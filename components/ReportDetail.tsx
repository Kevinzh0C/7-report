'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Report, ReportType, updateReport, deleteReport } from '@/lib/storage'
import { REPORT_CONFIG } from '@/lib/config'
import { getWeekday } from '@/lib/utils'
import PasswordModal from './PasswordModal'

interface ReportDetailProps {
  report: Report
  type: ReportType
}

export default function ReportDetail({ report, type }: ReportDetailProps) {
  const router = useRouter()
  const config = REPORT_CONFIG[type]
  const [isEditing, setIsEditing] = useState(false)
  const [content, setContent] = useState(report.content)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [modalError, setModalError] = useState('')
  const [saving, setSaving] = useState(false)

  const weekday = getWeekday(report.date)

  const handleEditAuth = (password: string) => {
    if (password !== '1709') {
      setModalError('密码错误')
      return
    }
    setShowEditModal(false)
    setModalError('')
    setIsEditing(true)
  }

  const handleSave = () => {
    setSaving(true)
    updateReport(type, report.id, content)
    setIsEditing(false)
    setSaving(false)
    router.push(`/${type}/${report.id}`)
    router.refresh()
  }

  const handleDelete = (password: string) => {
    if (password !== '1709') {
      setModalError('密码错误')
      return
    }
    deleteReport(type, report.id)
    setShowDeleteModal(false)
    setModalError('')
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
            {config.icon} {config.label}
          </h1>
          <div className="w-16" />
        </div>

        <div className="border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-lg font-medium text-gray-800">{report.date} {weekday}</p>
              <p className="text-sm text-gray-400 mt-0.5">{config.subtitle} · {report.date}</p>
            </div>
            <div className="flex gap-2">
              {!isEditing && (
                <>
                  <button
                    onClick={() => { setModalError(''); setShowEditModal(true) }}
                    className="text-sm px-3 py-1 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
                  >
                    编辑
                  </button>
                  <button
                    onClick={() => { setModalError(''); setShowDeleteModal(true) }}
                    className="text-sm px-3 py-1 border border-red-300 rounded-lg text-red-500 hover:bg-red-50"
                  >
                    删除
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="border-t border-gray-100 mt-3 pt-4">
            {isEditing ? (
              <div>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-4 min-h-[300px] focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                />
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => { setIsEditing(false); setContent(report.content) }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
                  >
                    取消
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    {saving ? '保存中...' : '保存'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {report.content}
              </div>
            )}
          </div>
        </div>
      </div>

      <PasswordModal
        isOpen={showEditModal}
        onClose={() => { setShowEditModal(false); setModalError('') }}
        onConfirm={handleEditAuth}
        action="编辑"
        error={modalError}
      />
      <PasswordModal
        isOpen={showDeleteModal}
        onClose={() => { setShowDeleteModal(false); setModalError('') }}
        onConfirm={handleDelete}
        action="删除"
        error={modalError}
      />
    </main>
  )
}
