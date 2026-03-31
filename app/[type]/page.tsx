import { notFound } from 'next/navigation'
import { getReports, ReportType } from '@/lib/kv'
import ReportList from '@/components/ReportList'

export const dynamic = 'force-dynamic'

const VALID_TYPES = ['daily', 'weekly', 'monthly']

export default async function TypePage({ params }: { params: { type: string } }) {
  if (!VALID_TYPES.includes(params.type)) notFound()
  const type = params.type as ReportType
  const reports = await getReports(type)
  return <ReportList type={type} reports={reports} />
}
