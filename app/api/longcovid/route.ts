import { NextResponse } from 'next/server'
import { LONG_COVID_DATA, getBurdenTier, totalEconomicBurdenBillEUR } from '@/lib/data'

export async function GET() {
  const enriched = LONG_COVID_DATA.map(c => ({
    ...c, tier: getBurdenTier(c),
    economicBurdenBillEUR: totalEconomicBurdenBillEUR(c),
  })).sort((a, b) => b.prevalencePct - a.prevalencePct)

  const totalCases = enriched.reduce((s, c) => s + c.estimatedCases, 0)
  const totalBurden = Math.round(enriched.reduce((s, c) => s + c.economicBurdenBillEUR, 0) * 10) / 10
  const withStrategy = enriched.filter(c => c.hasNationalStrategy).length

  return NextResponse.json({ data: enriched, totalCases, totalBurden, withStrategy, source: 'ONS + ECDC + WHO EURO 2022-2023' })
}
