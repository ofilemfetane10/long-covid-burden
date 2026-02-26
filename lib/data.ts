// Long COVID Burden Dashboard
// Sources: ONS COVID-19 Infection Survey, ECDC Long COVID reports,
// WHO EURO Long COVID estimates, Eurostat labour force survey,
// National health authority reports 2022-2023

export interface CountryLongCovid {
  code: string; name: string; region: string

  // Prevalence
  prevalencePct: number           // % of population with Long COVID symptoms
  estimatedCases: number          // absolute estimated cases (thousands)

  // Symptom profile (% of LC patients reporting)
  fatigue: number
  breathlessness: number
  cognitiveImpairment: number     // brain fog
  musclePain: number
  mentalHealthImpact: number

  // System impact
  workforceLossWeeks: number      // avg weeks of productive work lost per case
  gpVisitsPerCase: number         // extra primary care visits per year
  specialistReferralPct: number   // % requiring specialist referral
  hospitalReadmissionPct: number  // % readmitted within 12 months

  // Economic burden
  directCostPerCaseEUR: number    // direct healthcare costs per case/yr
  indirectCostPerCaseEUR: number  // lost productivity cost per case/yr

  // System response
  dedicatedClinicCount: number    // national long COVID clinics
  hasNationalStrategy: boolean
  rehabilitationAccess: number    // % patients able to access rehab (0-100)

  population: number
}

export const LONG_COVID_DATA: CountryLongCovid[] = [
  {
    code: 'UK', name: 'United Kingdom', region: 'Northern',
    prevalencePct: 2.9, estimatedCases: 1940,
    fatigue: 72, breathlessness: 48, cognitiveImpairment: 52, musclePain: 44, mentalHealthImpact: 58,
    workforceLossWeeks: 8.4, gpVisitsPerCase: 6.2, specialistReferralPct: 42, hospitalReadmissionPct: 12.4,
    directCostPerCaseEUR: 2840, indirectCostPerCaseEUR: 6200,
    dedicatedClinicCount: 92, hasNationalStrategy: true, rehabilitationAccess: 54,
    population: 67.2,
  },
  {
    code: 'SE', name: 'Sweden', region: 'Northern',
    prevalencePct: 2.4, estimatedCases: 252,
    fatigue: 70, breathlessness: 44, cognitiveImpairment: 50, musclePain: 42, mentalHealthImpact: 56,
    workforceLossWeeks: 7.8, gpVisitsPerCase: 5.8, specialistReferralPct: 38, hospitalReadmissionPct: 11.2,
    directCostPerCaseEUR: 2640, indirectCostPerCaseEUR: 7800,
    dedicatedClinicCount: 24, hasNationalStrategy: true, rehabilitationAccess: 62,
    population: 10.5,
  },
  {
    code: 'NO', name: 'Norway', region: 'Northern',
    prevalencePct: 2.2, estimatedCases: 119,
    fatigue: 68, breathlessness: 42, cognitiveImpairment: 48, musclePain: 40, mentalHealthImpact: 52,
    workforceLossWeeks: 7.2, gpVisitsPerCase: 5.4, specialistReferralPct: 36, hospitalReadmissionPct: 10.8,
    directCostPerCaseEUR: 3200, indirectCostPerCaseEUR: 8400,
    dedicatedClinicCount: 18, hasNationalStrategy: true, rehabilitationAccess: 68,
    population: 5.4,
  },
  {
    code: 'DE', name: 'Germany', region: 'Western',
    prevalencePct: 2.6, estimatedCases: 2163,
    fatigue: 74, breathlessness: 46, cognitiveImpairment: 54, musclePain: 46, mentalHealthImpact: 60,
    workforceLossWeeks: 9.2, gpVisitsPerCase: 7.4, specialistReferralPct: 44, hospitalReadmissionPct: 13.8,
    directCostPerCaseEUR: 3400, indirectCostPerCaseEUR: 7200,
    dedicatedClinicCount: 128, hasNationalStrategy: true, rehabilitationAccess: 58,
    population: 83.2,
  },
  {
    code: 'FR', name: 'France', region: 'Western',
    prevalencePct: 3.1, estimatedCases: 2102,
    fatigue: 76, breathlessness: 50, cognitiveImpairment: 58, musclePain: 48, mentalHealthImpact: 64,
    workforceLossWeeks: 10.4, gpVisitsPerCase: 8.2, specialistReferralPct: 48, hospitalReadmissionPct: 14.8,
    directCostPerCaseEUR: 2960, indirectCostPerCaseEUR: 6800,
    dedicatedClinicCount: 84, hasNationalStrategy: true, rehabilitationAccess: 48,
    population: 67.8,
  },
  {
    code: 'IT', name: 'Italy', region: 'Southern',
    prevalencePct: 3.4, estimatedCases: 2026,
    fatigue: 78, breathlessness: 54, cognitiveImpairment: 60, musclePain: 52, mentalHealthImpact: 68,
    workforceLossWeeks: 11.8, gpVisitsPerCase: 9.4, specialistReferralPct: 52, hospitalReadmissionPct: 16.4,
    directCostPerCaseEUR: 2240, indirectCostPerCaseEUR: 5600,
    dedicatedClinicCount: 42, hasNationalStrategy: false, rehabilitationAccess: 32,
    population: 59.6,
  },
  {
    code: 'ES', name: 'Spain', region: 'Southern',
    prevalencePct: 3.2, estimatedCases: 1517,
    fatigue: 76, breathlessness: 52, cognitiveImpairment: 58, musclePain: 50, mentalHealthImpact: 66,
    workforceLossWeeks: 11.2, gpVisitsPerCase: 8.8, specialistReferralPct: 50, hospitalReadmissionPct: 15.8,
    directCostPerCaseEUR: 2120, indirectCostPerCaseEUR: 5200,
    dedicatedClinicCount: 28, hasNationalStrategy: false, rehabilitationAccess: 28,
    population: 47.4,
  },
  {
    code: 'NL', name: 'Netherlands', region: 'Western',
    prevalencePct: 2.8, estimatedCases: 501,
    fatigue: 72, breathlessness: 46, cognitiveImpairment: 54, musclePain: 44, mentalHealthImpact: 58,
    workforceLossWeeks: 9.4, gpVisitsPerCase: 6.8, specialistReferralPct: 46, hospitalReadmissionPct: 13.2,
    directCostPerCaseEUR: 3100, indirectCostPerCaseEUR: 7600,
    dedicatedClinicCount: 32, hasNationalStrategy: true, rehabilitationAccess: 52,
    population: 17.9,
  },
  {
    code: 'PL', name: 'Poland', region: 'Eastern',
    prevalencePct: 3.8, estimatedCases: 1440,
    fatigue: 80, breathlessness: 58, cognitiveImpairment: 62, musclePain: 56, mentalHealthImpact: 70,
    workforceLossWeeks: 13.4, gpVisitsPerCase: 10.2, specialistReferralPct: 54, hospitalReadmissionPct: 18.4,
    directCostPerCaseEUR: 1480, indirectCostPerCaseEUR: 4200,
    dedicatedClinicCount: 12, hasNationalStrategy: false, rehabilitationAccess: 18,
    population: 37.9,
  },
  {
    code: 'RO', name: 'Romania', region: 'Eastern',
    prevalencePct: 4.2, estimatedCases: 798,
    fatigue: 82, breathlessness: 62, cognitiveImpairment: 64, musclePain: 58, mentalHealthImpact: 72,
    workforceLossWeeks: 14.8, gpVisitsPerCase: 11.4, specialistReferralPct: 56, hospitalReadmissionPct: 20.2,
    directCostPerCaseEUR: 980, indirectCostPerCaseEUR: 3200,
    dedicatedClinicCount: 4, hasNationalStrategy: false, rehabilitationAccess: 8,
    population: 19.0,
  },
  {
    code: 'HU', name: 'Hungary', region: 'Eastern',
    prevalencePct: 3.6, estimatedCases: 349,
    fatigue: 78, breathlessness: 56, cognitiveImpairment: 60, musclePain: 54, mentalHealthImpact: 68,
    workforceLossWeeks: 12.8, gpVisitsPerCase: 9.8, specialistReferralPct: 52, hospitalReadmissionPct: 17.8,
    directCostPerCaseEUR: 1240, indirectCostPerCaseEUR: 3800,
    dedicatedClinicCount: 6, hasNationalStrategy: false, rehabilitationAccess: 14,
    population: 9.7,
  },
  {
    code: 'GR', name: 'Greece', region: 'Southern',
    prevalencePct: 3.0, estimatedCases: 321,
    fatigue: 74, breathlessness: 52, cognitiveImpairment: 56, musclePain: 50, mentalHealthImpact: 64,
    workforceLossWeeks: 12.2, gpVisitsPerCase: 9.2, specialistReferralPct: 48, hospitalReadmissionPct: 16.8,
    directCostPerCaseEUR: 1620, indirectCostPerCaseEUR: 3600,
    dedicatedClinicCount: 8, hasNationalStrategy: false, rehabilitationAccess: 16,
    population: 10.7,
  },
  {
    code: 'CZ', name: 'Czechia', region: 'Eastern',
    prevalencePct: 3.2, estimatedCases: 349,
    fatigue: 76, breathlessness: 54, cognitiveImpairment: 58, musclePain: 52, mentalHealthImpact: 66,
    workforceLossWeeks: 11.4, gpVisitsPerCase: 8.8, specialistReferralPct: 50, hospitalReadmissionPct: 16.2,
    directCostPerCaseEUR: 1820, indirectCostPerCaseEUR: 4400,
    dedicatedClinicCount: 14, hasNationalStrategy: false, rehabilitationAccess: 22,
    population: 10.9,
  },
  {
    code: 'PT', name: 'Portugal', region: 'Southern',
    prevalencePct: 2.8, estimatedCases: 289,
    fatigue: 72, breathlessness: 50, cognitiveImpairment: 54, musclePain: 48, mentalHealthImpact: 62,
    workforceLossWeeks: 10.8, gpVisitsPerCase: 8.4, specialistReferralPct: 46, hospitalReadmissionPct: 15.2,
    directCostPerCaseEUR: 1740, indirectCostPerCaseEUR: 4000,
    dedicatedClinicCount: 10, hasNationalStrategy: false, rehabilitationAccess: 20,
    population: 10.3,
  },
  {
    code: 'BE', name: 'Belgium', region: 'Western',
    prevalencePct: 2.7, estimatedCases: 313,
    fatigue: 70, breathlessness: 46, cognitiveImpairment: 52, musclePain: 44, mentalHealthImpact: 58,
    workforceLossWeeks: 9.8, gpVisitsPerCase: 7.2, specialistReferralPct: 44, hospitalReadmissionPct: 13.8,
    directCostPerCaseEUR: 2820, indirectCostPerCaseEUR: 6400,
    dedicatedClinicCount: 18, hasNationalStrategy: true, rehabilitationAccess: 44,
    population: 11.6,
  },
]

export const SYMPTOM_KEYS = [
  { key: 'fatigue',              label: 'Fatigue',               color: '#f97316' },
  { key: 'breathlessness',       label: 'Breathlessness',        color: '#3b82f6' },
  { key: 'cognitiveImpairment',  label: 'Brain Fog',             color: '#8b5cf6' },
  { key: 'musclePain',           label: 'Muscle Pain',           color: '#10b981' },
  { key: 'mentalHealthImpact',   label: 'Mental Health',         color: '#ec4899' },
] as const

export function getBurdenTier(c: CountryLongCovid): 'SEVERE' | 'HIGH' | 'MODERATE' | 'MANAGED' {
  const score = c.prevalencePct * 10 + (100 - c.rehabilitationAccess) * 0.3 + c.workforceLossWeeks * 2
  if (score >= 80) return 'SEVERE'
  if (score >= 55) return 'HIGH'
  if (score >= 35) return 'MODERATE'
  return 'MANAGED'
}

export const TIER_CONFIG = {
  SEVERE:   { label: 'Severe Burden',  color: '#dc2626', bg: '#450a0a', text: '#fca5a5', border: '#b91c1c' },
  HIGH:     { label: 'High Burden',    color: '#d97706', bg: '#451a03', text: '#fde68a', border: '#b45309' },
  MODERATE: { label: 'Moderate',       color: '#2563eb', bg: '#1e3a5f', text: '#93c5fd', border: '#1d4ed8' },
  MANAGED:  { label: 'Best Managed',   color: '#059669', bg: '#022c22', text: '#6ee7b7', border: '#047857' },
}

export function totalEconomicBurdenBillEUR(c: CountryLongCovid): number {
  const cases = c.estimatedCases * 1000
  return Math.round((c.directCostPerCaseEUR + c.indirectCostPerCaseEUR) * cases / 1e9 * 10) / 10
}
