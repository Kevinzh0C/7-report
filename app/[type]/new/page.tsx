import { notFound } from 'next/navigation'
import NewReport from '@/components/NewReport'

const VALID_TYPES = ['daily', 'weekly', 'monthly']

export default function NewReportPage({ params }: { params: { type: string } }) {
  if (!VALID_TYPES.includes(params.type)) notFound()
  return <NewReport type={params.type as 'daily' | 'weekly' | 'monthly'} />
}
