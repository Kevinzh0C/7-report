'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { REPORT_CONFIG } from '@/lib/config'

interface NewReportProps {
  type: 'daily' | 'weekly' | 'monthly'
}

export default function NewReport({ type }: NewReportProps) {
  const router = useRouter()
  const config = REPORT_CONFIG[type]
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return
    setSubmitting(true)

    const res = await fetch('/api/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, content }),
    })

    if (res.ok) {
      router.push(`/${type}`)
      router.refresh()
    }
    setSubmitting(false)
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
