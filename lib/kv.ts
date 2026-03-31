export type ReportType = 'daily' | 'weekly' | 'monthly'

export interface Report {
  id: string
  date: string
  content: string
  type: ReportType
  createdAt: number
}

// Simple in-memory store — persists within the same serverless instance
// For production persistence, connect Vercel KV or Upstash from dashboard
const memoryStore = new Map<string, string>()
const memorySortedSets = new Map<string, { score: number; member: string }[]>()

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
  memoryStore.set(`report:${type}:${id}`, JSON.stringify(report))
  const set = memorySortedSets.get(`reports:${type}`) || []
  set.push({ score: report.createdAt, member: id })
  set.sort((a, b) => b.score - a.score)
  memorySortedSets.set(`reports:${type}`, set)
  return report
}

export async function getReport(type: ReportType, id: string): Promise<Report | null> {
  const data = memoryStore.get(`report:${type}:${id}`)
  if (!data) return null
  return JSON.parse(data)
}

export async function getReports(type: ReportType): Promise<Report[]> {
  const set = memorySortedSets.get(`reports:${type}`) || []
  const reports: Report[] = []
  for (const { member: id } of set) {
    const report = await getReport(type, id)
    if (report) reports.push(report)
  }
  return reports
}

export async function getReportCount(type: ReportType): Promise<number> {
  return (memorySortedSets.get(`reports:${type}`) || []).length
}

export async function updateReport(type: ReportType, id: string, content: string): Promise<Report | null> {
  const report = await getReport(type, id)
  if (!report) return null
  report.content = content
  memoryStore.set(`report:${type}:${id}`, JSON.stringify(report))
  return report
}

export async function deleteReport(type: ReportType, id: string): Promise<boolean> {
  memoryStore.delete(`report:${type}:${id}`)
  const set = memorySortedSets.get(`reports:${type}`) || []
  memorySortedSets.set(`reports:${type}`, set.filter(s => s.member !== id))
  return true
}
