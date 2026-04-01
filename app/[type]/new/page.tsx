'use client'

import { useParams, notFound } from 'next/navigation'
import NewReport from '@/components/NewReport'
import { ReportType } from '@/lib/storage'

const VALID_TYPES = ['daily', 'weekly', 'monthly']

export default function NewReportPage() {
  const params = useParams()
  const type = params.type as string

  if (!VALID_TYPES.includes(type)) notFound()

  return <NewReport type={type as ReportType} />
}
