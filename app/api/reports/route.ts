import { NextRequest, NextResponse } from 'next/server'
import { createReport, getReports, getReport, updateReport, deleteReport, ReportType } from '@/lib/kv'
import { PASSWORD } from '@/lib/config'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type') as ReportType
  const id = searchParams.get('id')

  if (!type || !['daily', 'weekly', 'monthly'].includes(type)) {
    return NextResponse.json({ error: 'Invalid type' }, { status: 400 })
  }

  if (id) {
    const report = await getReport(type, id)
    if (!report) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(report)
  }

  const reports = await getReports(type)
  return NextResponse.json(reports)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { type, content } = body

  if (!type || !['daily', 'weekly', 'monthly'].includes(type)) {
    return NextResponse.json({ error: 'Invalid type' }, { status: 400 })
  }
  if (!content || !content.trim()) {
    return NextResponse.json({ error: 'Content required' }, { status: 400 })
  }

  const report = await createReport(type as ReportType, content.trim())
  return NextResponse.json(report, { status: 201 })
}

export async function PUT(request: NextRequest) {
  const body = await request.json()
  const { type, id, content, password } = body

  if (password !== PASSWORD) {
    return NextResponse.json({ error: '密码错误' }, { status: 403 })
  }
  if (!type || !id || !content) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }

  const report = await updateReport(type as ReportType, id, content.trim())
  if (!report) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(report)
}

export async function DELETE(request: NextRequest) {
  const body = await request.json()
  const { type, id, password } = body

  if (password !== PASSWORD) {
    return NextResponse.json({ error: '密码错误' }, { status: 403 })
  }
  if (!type || !id) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }

  await deleteReport(type as ReportType, id)
  return NextResponse.json({ success: true })
}
