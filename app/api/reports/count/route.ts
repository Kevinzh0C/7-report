import { NextResponse } from 'next/server'
import { getReportCount } from '@/lib/kv'

export const dynamic = 'force-dynamic'

export async function GET() {
  const [daily, weekly, monthly] = await Promise.all([
    getReportCount('daily'),
    getReportCount('weekly'),
    getReportCount('monthly'),
  ])
  return NextResponse.json({ daily, weekly, monthly })
}
