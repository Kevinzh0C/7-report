import Link from 'next/link'
import { getReportCount, ReportType } from '@/lib/kv'
import { REPORT_CONFIG } from '@/lib/config'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const types: ReportType[] = ['daily', 'weekly', 'monthly']
  const counts = await Promise.all(types.map(t => getReportCount(t)))

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-2">7的报告</h1>
          <p className="text-gray-500">7&apos;s Personal Report</p>
        </div>

        <div className="space-y-4">
          {types.map((type, i) => {
            const config = REPORT_CONFIG[type]
            return (
              <Link
                key={type}
                href={`/${type}`}
                className="block border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-gray-300 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{config.icon}</span>
                    <div>
                      <h2 className="text-xl font-semibold">{config.label}</h2>
                      <p className="text-gray-500 text-sm">{config.subtitle} / {config.englishLabel}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-blue-600">{counts[i]}</span>
                    <p className="text-gray-400 text-sm">篇报告</p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="text-center mt-12 text-gray-400 text-sm">
          共 {counts.reduce((a, b) => a + b, 0)} 篇报告
        </div>
      </div>
    </main>
  )
}
