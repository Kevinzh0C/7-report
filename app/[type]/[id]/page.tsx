import { notFound } from 'next/navigation'
import { getReport, ReportType } from '@/lib/kv'
import ReportDetail from '@/components/ReportDetail'

export const dynamic = 'force-dynamic'

const VALID_TYPES = ['daily', 'weekly', 'monthly']

export default async function ReportDetailPage({ params }: { params: { type: string; id: string } }) {
  if (!VALID_TYPES.includes(params.type)) notFound()
  const type = params.type as ReportType
  const report = await getReport(type, params.id)
  if (!report) notFound()
  return <ReportDetail report={report} type={type} />
}
