'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Report } from '@/lib/kv'
import { REPORT_CONFIG } from '@/lib/config'
import PasswordModal from './PasswordModal'

interface ReportDetailProps {
  report: Report
  type: 'daily' | 'weekly' | 'monthly'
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

  const handleEditAuth = (password: string) => {
    if (password !== '1709') {
      setModalError('密码错误')
      return
    }
    setShowEditModal(false)
    setModalError('')
    setIsEditing(true)
  }

  const handleSave = async () => {
    setSaving(true)
    const res = await fetch('/api/reports', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, id: report.id, content, password: '1709' }),
    })
    if (res.ok) {
      setIsEditing(false)
      router.refresh()
    }
    setSaving(false)
  }

  const handleDelete = async (password: string) => {
    if (password !== '1709') {
      setModalError('密码错误')
      return
    }
    const res = await fetch('/api/reports', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, id: report.id, password }),
    })
    if (res.ok) {
      router.push(`/${type}`)
      router.refresh()
    }
    setShowDeleteModal(false)
    setModalError('')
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
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-gray-400 text-sm">{report.date}</span>
              <span className="text-xs text-gray-300 ml-2">📝 文字</span>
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
