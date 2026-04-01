export type ReportType = 'daily' | 'weekly' | 'monthly'

export interface Report {
  id: string
  date: string
  content: string
  type: ReportType
  createdAt: number
}

const STORAGE_KEY = '7report_data'

function getAll(): Report[] {
  if (typeof window === 'undefined') return []
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : []
}

function saveAll(reports: Report[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports))
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export function createReport(type: ReportType, content: string, date: string): Report {
  const report: Report = { id: generateId(), date, content, type, createdAt: Date.now() }
  const all = getAll()
  all.unshift(report)
  saveAll(all)
  return report
}

export function getReports(type: ReportType): Report[] {
  return getAll().filter(r => r.type === type).sort((a, b) => b.createdAt - a.createdAt)
}

export function getReport(type: ReportType, id: string): Report | null {
  return getAll().find(r => r.type === type && r.id === id) || null
}

export function updateReport(type: ReportType, id: string, content: string, date?: string): Report | null {
  const all = getAll()
  const idx = all.findIndex(r => r.type === type && r.id === id)
  if (idx === -1) return null
  all[idx].content = content
  if (date) all[idx].date = date
  saveAll(all)
  return all[idx]
}

export function deleteReport(type: ReportType, id: string): boolean {
  const all = getAll()
  const filtered = all.filter(r => !(r.type === type && r.id === id))
  saveAll(filtered)
  return filtered.length < all.length
}

export function getReportCount(type: ReportType): number {
  return getAll().filter(r => r.type === type).length
}

export function getAllReportCount(): number {
  return getAll().length
}
