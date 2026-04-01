'use client'

import { useParams, notFound } from 'next/navigation'
import { ReportType } from '@/lib/storage'
import ReportList from '@/components/ReportList'

const VALID_TYPES = ['daily', 'weekly', 'monthly']

export default function TypePage() {
  const params = useParams()
  const type = params.type as string

  if (!VALID_TYPES.includes(type)) notFound()

  return <ReportList type={type as ReportType} />
}
