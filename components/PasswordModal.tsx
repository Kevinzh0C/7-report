'use client'

import { useState, useEffect } from 'react'

interface PasswordModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (password: string) => void
  action: string
  error?: string
}

export default function PasswordModal({ isOpen, onClose, onConfirm, action, error: externalError }: PasswordModalProps) {
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (!isOpen) setPassword('')
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onConfirm(password)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-xl">
        <h3 className="text-lg font-semibold mb-4">请输入密码{action}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="请输入密码"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
          {externalError && <p className="text-red-500 text-sm mb-3">{externalError}</p>}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              确认
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
