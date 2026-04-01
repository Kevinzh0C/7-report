import { ReportType } from './storage'

export const REPORT_CONFIG: Record<ReportType, {
  icon: string
  label: string
  subtitle: string
  englishLabel: string
  emptyText: string
}> = {
  daily: {
    icon: '📅',
    label: '日报',
    subtitle: '每日工作记录',
    englishLabel: 'Daily Report',
    emptyText: '还没有日报',
  },
  weekly: {
    icon: '📊',
    label: '周报',
    subtitle: '每周工作总结',
    englishLabel: 'Weekly Report',
    emptyText: '还没有周报',
  },
  monthly: {
    icon: '📈',
    label: '月报',
    subtitle: '每月复盘总结',
    englishLabel: 'Monthly Report',
    emptyText: '还没有月报',
  },
}

export const PASSWORD = '1709'
