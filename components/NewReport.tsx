'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { REPORT_CONFIG } from '@/lib/config'
import { createReport, ReportType } from '@/lib/storage'

interface NewReportProps {
  type: ReportType
}

function getTodayStr() {
  const d = new Date()
  return d.toISOString().split('T')[0]
}

export default function NewReport({ type }: NewReportProps) {
  const router = useRouter()
  const config = REPORT_CONFIG[type]
  const [content, setContent] = useState('')
  const [date, setDate] = useState(getTodayStr())
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim() || !date) return
    setSubmitting(true)
    createReport(type, content.trim(), date)
    window.location.href = `/${type}`
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <Link href={`/${type}`} className="text-gray-500 hover:text-gray-700 text-lg">
            ‹ 返回
          </Link>
          <h1 className="text-xl font-semibold">
            {config.icon} 新建{config.label}
          </h1>
          <div className="w-16" />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="border border-gray-200 rounded-xl p-6">
            <div className="mb-4">
              <label className="block text-sm text-gray-500 mb-1">日期</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={`请输入${config.label}内容...`}
              className="w-full border border-gray-300 rounded-lg p-4 min-h-[300px] focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y mb-4"
              autoFocus
            />

            <div className="border border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-400 mb-4">
              <p>📎 文件上传（即将支持）</p>
              <p className="text-sm mt-1">拖拽文件到此处或点击上传</p>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting || !content.trim()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {submitting ? '提交中...' : '提交'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  )
}
