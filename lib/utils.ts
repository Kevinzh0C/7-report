export function getWeekday(dateStr: string): string {
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return days[new Date(dateStr + 'T00:00:00').getDay()]
}

export function getTodayStr(): string {
  const d = new Date()
  return d.toISOString().split('T')[0]
}

export function getDayNumber(dateStr: string): string {
  return dateStr.split('-')[2] || ''
}
