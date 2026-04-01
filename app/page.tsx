'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ReportType, getReportCount, getAllReportCount } from '@/lib/storage'
import { REPORT_CONFIG } from '@/lib/config'
import { getTodayStr } from '@/lib/utils'

const TYPES: ReportType[] = ['daily', 'weekly', 'monthly']

export default function HomePage() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0])
  const [total, setTotal] = useState(0)

  useEffect(() => {
    setCounts(TYPES.map(t => getReportCount(t)))
    setTotal(getAllReportCount())
  }, [])

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-1">7的报告</h1>
          <p className="text-gray-400 text-sm mb-4">{getTodayStr()}</p>
          <p className="text-lg font-medium text-gray-700">我的报告</p>
          <p className="text-gray-400 text-sm mt-1">选择栏目，查看或上传报告</p>
        </div>

        <div className="space-y-4">
          {TYPES.map((type, i) => {
            const config = REPORT_CONFIG[type]
            return (
              <Link
                key={type}
                href={`/${type}`}
                className="block border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-gray-300 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{config.icon}</span>
                    <div>
                      <h2 className="text-xl font-semibold">{config.label}</h2>
                      <p className="text-gray-500 text-sm">{config.subtitle} / {config.englishLabel}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <span className="text-2xl font-bold text-blue-600">{counts[i]}</span>
                      <p className="text-gray-400 text-sm">篇报告</p>
                    </div>
                    <span className="text-gray-300 text-2xl">›</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="text-center mt-12 text-gray-400 text-sm">
          共 {total} 篇报告
        </div>
      </div>
    </main>
  )
}
