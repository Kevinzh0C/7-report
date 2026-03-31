import { NextRequest, NextResponse } from 'next/server'
import { getReport, updateReport, deleteReport, ReportType } from '@/lib/kv'
import { PASSWORD } from '@/lib/config'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type') as ReportType

  if (!type || !['daily', 'weekly', 'monthly'].includes(type)) {
    return NextResponse.json({ error: 'Invalid type' }, { status: 400 })
  }

  const report = await getReport(type, params.id)
  if (!report) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(report)
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const body = await request.json()
  const { type, content, password } = body

  if (password !== PASSWORD) {
    return NextResponse.json({ error: '密码错误' }, { status: 403 })
  }
  if (!type || !content) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }

  const report = await updateReport(type as ReportType, params.id, content.trim())
  if (!report) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(report)
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const body = await request.json()
  const { type, password } = body

  if (password !== PASSWORD) {
    return NextResponse.json({ error: '密码错误' }, { status: 403 })
  }
  if (!type) {
    return NextResponse.json({ error: 'Missing type' }, { status: 400 })
  }

  await deleteReport(type as ReportType, params.id)
  return NextResponse.json({ success: true })
}
