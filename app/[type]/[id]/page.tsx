'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Report, ReportType, getReport } from '@/lib/storage'
import ReportDetail from '@/components/ReportDetail'

const VALID_TYPES = ['daily', 'weekly', 'monthly']

export default function ReportDetailPage() {
  const params = useParams()
  const type = params.type as string
  const id = params.id as string
  const [report, setReport] = useState<Report | null | undefined>(undefined)

  useEffect(() => {
    if (!VALID_TYPES.includes(type)) {
      setReport(null)
      return
    }
    const r = getReport(type as ReportType, id)
    setReport(r)
  }, [type, id])

  if (report === undefined) {
    return (
      <main className="min-h-screen bg-white">
        <div className="max-w-2xl mx-auto px-4 py-6 text-center text-gray-400">
          加载中...
        </div>
      </main>
    )
  }

  if (!report) {
    return (
      <main className="min-h-screen bg-white">
        <div className="max-w-2xl mx-auto px-4 py-6 text-center">
          <p className="text-gray-400 text-lg mb-4">报告不存在</p>
          <Link href={`/${type}`} className="text-blue-600 hover:underline">
            返回列表
          </Link>
        </div>
      </main>
    )
  }

  return <ReportDetail report={report} type={type as ReportType} />
}
