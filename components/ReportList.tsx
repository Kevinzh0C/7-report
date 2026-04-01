'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Report, ReportType, getReports } from '@/lib/storage'
import { REPORT_CONFIG } from '@/lib/config'
import { getDayNumber, getWeekday } from '@/lib/utils'

interface ReportListProps {
  type: ReportType
}

export default function ReportList({ type }: ReportListProps) {
  const config = REPORT_CONFIG[type]
  const [reports, setReports] = useState<Report[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setReports(getReports(type))
    setLoaded(true)
  }, [type])

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="text-gray-500 hover:text-gray-700 text-lg">
            ‹ 返回
          </Link>
          <h1 className="text-xl font-semibold">
            {config.icon} {config.label}
          </h1>
          <Link
            href={`/${type}/new`}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
          >
            + 新建
          </Link>
        </div>

        <p className="text-gray-400 text-sm text-center mb-6">
          {config.subtitle} / {config.englishLabel}
        </p>

        {!loaded ? (
          <div className="text-center py-20">
            <p className="text-gray-400">加载中...</p>
          </div>
        ) : reports.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">{config.emptyText}</p>
            <p className="text-gray-300 text-sm mt-2">点击右上角「+ 新建」创建第一篇</p>
          </div>
        ) : (
          <div className="space-y-3">
            {reports.map((report) => (
              <Link
                key={report.id}
                href={`/${type}/${report.id}`}
                className="block border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-gray-300 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-16 text-center">
                    <div className="text-3xl font-bold text-blue-600 leading-tight">
                      {getDayNumber(report.date)}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">{report.date}</div>
                    <div className="text-xs text-gray-400">{getWeekday(report.date)}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gray-300">📝 文字</span>
                    </div>
                    <p className="text-gray-700 truncate">
                      {report.content.substring(0, 50)}{report.content.length > 50 ? '...' : ''}
                    </p>
                  </div>
                  <span className="text-gray-300 ml-3">›</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
