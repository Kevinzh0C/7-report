import { kv as vercelKv } from '@vercel/kv'

export type ReportType = 'daily' | 'weekly' | 'monthly'

export interface Report {
  id: string
  date: string
  content: string
  type: ReportType
  createdAt: number
}

// In-memory fallback for local development without Vercel KV
const memoryStore = new Map<string, string>()
const memorySortedSets = new Map<string, { score: number; member: string }[]>()

const isKvAvailable = !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN)

const kvAdapter = {
  async set(key: string, value: string) {
    if (isKvAvailable) {
      await vercelKv.set(key, value)
    } else {
      memoryStore.set(key, value)
    }
  },
  async get<T>(key: string): Promise<T | null> {
    if (isKvAvailable) {
      return vercelKv.get<T>(key)
    }
    const val = memoryStore.get(key)
    return val !== undefined ? (val as unknown as T) : null
  },
  async del(key: string) {
    if (isKvAvailable) {
      await vercelKv.del(key)
    } else {
      memoryStore.delete(key)
    }
  },
  async zadd(key: string, item: { score: number; member: string }) {
    if (isKvAvailable) {
      await vercelKv.zadd(key, item)
    } else {
      const set = memorySortedSets.get(key) || []
      set.push(item)
      set.sort((a, b) => a.score - b.score)
      memorySortedSets.set(key, set)
    }
  },
  async zrange(key: string, start: number, stop: number, opts?: { rev?: boolean }): Promise<string[]> {
    if (isKvAvailable) {
      return vercelKv.zrange(key, start, stop, opts)
    }
    const set = memorySortedSets.get(key) || []
    const members = set.map(s => s.member)
    if (opts?.rev) members.reverse()
    if (stop === -1) return members.slice(start)
    return members.slice(start, stop + 1)
  },
  async zcard(key: string): Promise<number> {
    if (isKvAvailable) {
      return vercelKv.zcard(key)
    }
    return (memorySortedSets.get(key) || []).length
  },
  async zrem(key: string, member: string) {
    if (isKvAvailable) {
      await vercelKv.zrem(key, member)
    } else {
      const set = memorySortedSets.get(key) || []
      memorySortedSets.set(key, set.filter(s => s.member !== member))
    }
  },
}

export function generateId(): string {
  const now = new Date()
  const date = now.toISOString().split('T')[0]
  return `${date}-${Date.now()}`
}

export async function createReport(type: ReportType, content: string): Promise<Report> {
  const id = generateId()
  const now = new Date()
  const report: Report = {
    id,
    date: now.toISOString().split('T')[0],
    content,
    type,
    createdAt: Date.now(),
  }
  await kvAdapter.set(`report:${type}:${id}`, JSON.stringify(report))
  await kvAdapter.zadd(`reports:${type}`, { score: report.createdAt, member: id })
  return report
}

export async function getReport(type: ReportType, id: string): Promise<Report | null> {
  const data = await kvAdapter.get<string>(`report:${type}:${id}`)
  if (!data) return null
  return typeof data === 'string' ? JSON.parse(data) : data as unknown as Report
}

export async function getReports(type: ReportType): Promise<Report[]> {
  const ids = await kvAdapter.zrange(`reports:${type}`, 0, -1, { rev: true })
  if (!ids || ids.length === 0) return []
  const reports: Report[] = []
  for (const id of ids) {
    const report = await getReport(type, id as string)
    if (report) reports.push(report)
  }
  return reports
}

export async function getReportCount(type: ReportType): Promise<number> {
  const count = await kvAdapter.zcard(`reports:${type}`)
  return count || 0
}

export async function updateReport(type: ReportType, id: string, content: string): Promise<Report | null> {
  const report = await getReport(type, id)
  if (!report) return null
  report.content = content
  await kvAdapter.set(`report:${type}:${id}`, JSON.stringify(report))
  return report
}

export async function deleteReport(type: ReportType, id: string): Promise<boolean> {
  await kvAdapter.del(`report:${type}:${id}`)
  await kvAdapter.zrem(`reports:${type}`, id)
  return true
}
