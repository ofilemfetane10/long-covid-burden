'use client'
import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, ScatterChart, Scatter, ReferenceLine } from 'recharts'
import { SYMPTOM_KEYS, TIER_CONFIG } from '@/lib/data'

interface Country { code:string; name:string; region:string; prevalencePct:number; estimatedCases:number; fatigue:number; breathlessness:number; cognitiveImpairment:number; musclePain:number; mentalHealthImpact:number; workforceLossWeeks:number; gpVisitsPerCase:number; specialistReferralPct:number; hospitalReadmissionPct:number; directCostPerCaseEUR:number; indirectCostPerCaseEUR:number; dedicatedClinicCount:number; hasNationalStrategy:boolean; rehabilitationAccess:number; population:number; tier:keyof typeof TIER_CONFIG; economicBurdenBillEUR:number }

function Tip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return <div style={{ background:'var(--surface2)', border:'1px solid var(--border2)', borderRadius:8, padding:'10px 14px', fontFamily:'Fira Mono', fontSize:11 }}>
    <div style={{ color:'var(--text-mid)', marginBottom:6 }}>{label}</div>
    {payload.map((p:any)=><div key={p.name} style={{ display:'flex', justifyContent:'space-between', gap:16 }}><span style={{ color:p.color||'var(--purple)' }}>{p.name}</span><span style={{ color:'var(--text)' }}>{typeof p.value==='number'?p.value.toFixed(1):p.value}</span></div>)}
  </div>
}

export default function Home() {
  const [data, setData] = useState<Country[]>([])
  const [sel, setSel] = useState<string|null>('FR')
  const [view, setView] = useState<'prevalence'|'symptoms'|'economic'|'response'>('prevalence')
  const [totalCases, setTotalCases] = useState(0)
  const [totalBurden, setTotalBurden] = useState(0)
  const [withStrategy, setWithStrategy] = useState(0)

  useEffect(() => {
    fetch('/api/longcovid').then(r=>r.json()).then(j=>{
      setData(j.data); setTotalCases(j.totalCases)
      setTotalBurden(j.totalBurden); setWithStrategy(j.withStrategy)
    })
  }, [])

  const selected = data.find(d=>d.code===sel)
  const euAvgPrevalence = data.length ? (data.reduce((s,c)=>s+c.prevalencePct,0)/data.length).toFixed(1) : 0

  const prevBar = [...data].sort((a,b)=>b.prevalencePct-a.prevalencePct).map(d=>({ name:d.code, value:d.prevalencePct, tier:d.tier }))
  const econBar = [...data].sort((a,b)=>b.economicBurdenBillEUR-a.economicBurdenBillEUR).map(d=>({ name:d.code, direct:+(d.directCostPerCaseEUR/1000).toFixed(1), indirect:+(d.indirectCostPerCaseEUR/1000).toFixed(1), tier:d.tier }))
  const respBar = [...data].sort((a,b)=>b.rehabilitationAccess-a.rehabilitationAccess).map(d=>({ name:d.code, value:d.rehabilitationAccess, clinics:d.dedicatedClinicCount, tier:d.tier }))
  const radarData = selected ? SYMPTOM_KEYS.map(s=>({ symptom:s.label, pct:selected[s.key as keyof Country] as number, euAvg:Math.round(data.reduce((sum,c)=>sum+(c[s.key as keyof Country] as number),0)/data.length) })) : []
  const scatterData = data.map(d=>({ name:d.name, code:d.code, prev:d.prevalencePct, rehab:d.rehabilitationAccess, tier:d.tier }))

  if (!data.length) return <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)', color:'var(--text-mid)', fontFamily:'Fira Mono' }}>Loading Long COVID data...</div>

  return (
    <div style={{ background:'var(--bg)', minHeight:'100vh' }}>
      <header style={{ background:'var(--surface)', borderBottom:'1px solid var(--border)', padding:'20px 32px' }}>
        <div style={{ maxWidth:1400, margin:'0 auto' }}>
          <div className="lbl" style={{ marginBottom:8 }}>ONS · ECDC · WHO EURO · {data.length} COUNTRIES · 2022-2023</div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:16 }}>
            <div>
              <h1 style={{ fontSize:'clamp(20px,3vw,38px)', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.02em' }}>
                Long COVID<br/><span style={{ color:'var(--purple)' }}>Burden Dashboard</span>
              </h1>
              <p style={{ fontSize:13, color:'var(--text-mid)', marginTop:8, maxWidth:460, lineHeight:1.6 }}>
                Prevalence, symptom burden, economic impact and health system response capacity across European countries — the chronic disease emergency hiding in plain sight.
              </p>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10 }}>
              {[
                {l:'Estimated cases',v:(totalCases/1000).toFixed(0)+'M',c:'var(--purple)'},
                {l:'EU avg prevalence',v:euAvgPrevalence+'%',c:'var(--pink)'},
                {l:'Economic burden',v:'€'+totalBurden+'B',c:'var(--amber)'},
                {l:'National strategies',v:withStrategy+'/'+data.length,c:'var(--teal)'},
              ].map(s=>(
                <div key={s.l} className="panel" style={{ padding:'12px 16px' }}>
                  <div className="lbl" style={{ marginBottom:4 }}>{s.l}</div>
                  <div style={{ fontFamily:'Fira Mono', fontSize:22, fontWeight:500, color:s.c, lineHeight:1 }}>{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div style={{ maxWidth:1400, margin:'0 auto', padding:'24px 32px', display:'flex', flexDirection:'column', gap:20 }}>
        {/* Tabs */}
        <div style={{ display:'flex', gap:8, flexWrap:'wrap', alignItems:'center' }}>
          {[{id:'prevalence',l:'Prevalence'},{id:'symptoms',l:'Symptom Profile'},{id:'economic',l:'Economic Burden'},{id:'response',l:'System Response'}].map(v=>(
            <button key={v.id} onClick={()=>setView(v.id as any)} style={{ fontFamily:'Manrope', fontSize:12, fontWeight:600, padding:'6px 16px', borderRadius:999, cursor:'pointer', border:`1.5px solid ${view===v.id?'var(--purple)':'var(--border)'}`, background:view===v.id?'var(--purple-dim)':'transparent', color:view===v.id?'var(--purple)':'var(--text-mid)' }}>{v.l}</button>
          ))}
          <div style={{ marginLeft:'auto', display:'flex', gap:10, flexWrap:'wrap' }}>
            {Object.entries(TIER_CONFIG).map(([k,v])=>(
              <div key={k} style={{ display:'flex', alignItems:'center', gap:5 }}>
                <span style={{ width:8,height:8,borderRadius:'50%',background:v.color,display:'inline-block' }}/>
                <span style={{ fontFamily:'Fira Mono', fontSize:9, color:'var(--text-dim)', textTransform:'uppercase' }}>{v.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:sel?'1fr 340px':'1fr', gap:20, alignItems:'start' }}>
          <div>
            {view==='prevalence' && (
              <div className="panel animate-in" style={{ padding:20 }}>
                <div className="lbl" style={{ marginBottom:12 }}>Long COVID Prevalence — % of Population</div>
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={prevBar} margin={{ left:-10, right:10 }}>
                    <CartesianGrid strokeDasharray="2 4" stroke="var(--border)" vertical={false}/>
                    <XAxis dataKey="name" tick={{ fill:'var(--text-dim)', fontSize:9, fontFamily:'Fira Mono' }}/>
                    <YAxis tick={{ fill:'var(--text-dim)', fontSize:9, fontFamily:'Fira Mono' }} tickFormatter={v=>v+'%'}/>
                    <Tooltip content={<Tip/>}/>
                    <ReferenceLine y={+euAvgPrevalence} stroke="var(--purple)" strokeDasharray="4 3" label={{ value:'EU avg', position:'right', fill:'var(--purple)', fontSize:9 }}/>
                    <Bar dataKey="value" name="Prevalence %" radius={[4,4,0,0]}>
                      {prevBar.map((d,i)=><Cell key={i} fill={TIER_CONFIG[d.tier].color} opacity={0.85}/>)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {view==='symptoms' && (
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                <div className="panel animate-in" style={{ padding:20 }}>
                  <div className="lbl" style={{ marginBottom:6 }}>Prevalence vs Rehabilitation Access — System Gap</div>
                  <p style={{ fontSize:11, color:'var(--text-mid)', marginBottom:14 }}>Countries top-right (high prevalence, low rehab access) face the worst unmet burden. Click a point to select.</p>
                  <ResponsiveContainer width="100%" height={280}>
                    <ScatterChart margin={{ top:10, right:20, bottom:20, left:-10 }}>
                      <CartesianGrid strokeDasharray="2 4" stroke="var(--border)"/>
                      <XAxis dataKey="prev" name="Prevalence %" type="number" tick={{ fill:'var(--text-dim)', fontSize:9, fontFamily:'Fira Mono' }} label={{ value:'Prevalence %', position:'insideBottom', offset:-10, fill:'var(--text-dim)', fontSize:10 }}/>
                      <YAxis dataKey="rehab" name="Rehab Access %" type="number" tick={{ fill:'var(--text-dim)', fontSize:9, fontFamily:'Fira Mono' }} label={{ value:'Rehab Access %', angle:-90, position:'insideLeft', fill:'var(--text-dim)', fontSize:10 }}/>
                      <Tooltip cursor={{ strokeDasharray:'3 3' }} content={({active,payload})=>{
                        if(!active||!payload?.length) return null
                        const d=payload[0].payload
                        return <div style={{ background:'var(--surface2)', border:'1px solid var(--border2)', borderRadius:8, padding:'10px 14px', fontFamily:'Fira Mono', fontSize:11 }}>
                          <div style={{ fontFamily:'Manrope', fontWeight:700, marginBottom:4, color:'var(--text)' }}>{d.name}</div>
                          <div style={{ color:'var(--pink)' }}>Prevalence: {d.prev}%</div>
                          <div style={{ color:'var(--teal)' }}>Rehab access: {d.rehab}%</div>
                        </div>
                      }}/>
                      <Scatter data={scatterData} onClick={(d:any)=>setSel(d.code)}>
                        {scatterData.map((d,i)=><Cell key={i} fill={TIER_CONFIG[d.tier].color} opacity={0.85} r={7}/>)}
                      </Scatter>
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {view==='economic' && (
              <div className="panel animate-in" style={{ padding:20 }}>
                <div className="lbl" style={{ marginBottom:12 }}>Direct + Indirect Cost per Case — €000s/patient/year</div>
                <ResponsiveContainer width="100%" height={340}>
                  <BarChart data={econBar} margin={{ left:-10, right:10 }}>
                    <CartesianGrid strokeDasharray="2 4" stroke="var(--border)" vertical={false}/>
                    <XAxis dataKey="name" tick={{ fill:'var(--text-dim)', fontSize:9, fontFamily:'Fira Mono' }}/>
                    <YAxis tick={{ fill:'var(--text-dim)', fontSize:9, fontFamily:'Fira Mono' }} tickFormatter={v=>'€'+v+'k'}/>
                    <Tooltip content={<Tip/>}/>
                    <Bar dataKey="direct" name="Direct €k/case" fill="var(--purple)" opacity={0.8} stackId="a" radius={[0,0,0,0]}/>
                    <Bar dataKey="indirect" name="Indirect €k/case" fill="var(--pink)" opacity={0.8} stackId="a" radius={[4,4,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
                <div style={{ display:'flex', gap:16, marginTop:12, paddingTop:12, borderTop:'1px solid var(--border)' }}>
                  {[{c:'var(--purple)',l:'Direct healthcare costs'},{c:'var(--pink)',l:'Indirect (productivity lost)'}].map(i=>(
                    <div key={i.l} style={{ display:'flex', alignItems:'center', gap:6 }}>
                      <span style={{ width:12,height:8,borderRadius:2,background:i.c,display:'inline-block' }}/>
                      <span style={{ fontFamily:'Fira Mono', fontSize:9, color:'var(--text-dim)' }}>{i.l}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {view==='response' && (
              <div className="panel animate-in" style={{ padding:20 }}>
                <div className="lbl" style={{ marginBottom:12 }}>Rehabilitation Access % — System Response Capacity</div>
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={respBar} margin={{ left:-10, right:10 }}>
                    <CartesianGrid strokeDasharray="2 4" stroke="var(--border)" vertical={false}/>
                    <XAxis dataKey="name" tick={{ fill:'var(--text-dim)', fontSize:9, fontFamily:'Fira Mono' }}/>
                    <YAxis domain={[0,100]} tick={{ fill:'var(--text-dim)', fontSize:9, fontFamily:'Fira Mono' }} tickFormatter={v=>v+'%'}/>
                    <Tooltip content={<Tip/>}/>
                    <Bar dataKey="value" name="Rehab Access %" radius={[4,4,0,0]}>
                      {respBar.map((d,i)=><Cell key={i} fill={d.value>50?'var(--teal)':d.value>25?'var(--amber)':'var(--red)'} opacity={0.85}/>)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {sel && selected && (
            <div className="panel animate-in" style={{ padding:22, position:'sticky', top:80 }}>
              <div style={{ borderBottom:'1px solid var(--border)', paddingBottom:14, marginBottom:16, display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                <div>
                  <div className="lbl" style={{ marginBottom:4 }}>{selected.region}</div>
                  <h2 style={{ fontSize:20, fontWeight:700, color:'var(--text)' }}>{selected.name}</h2>
                  <span className="badge" style={{ color:TIER_CONFIG[selected.tier].text, background:TIER_CONFIG[selected.tier].bg+'cc', borderColor:TIER_CONFIG[selected.tier].border, marginTop:6, display:'inline-block' }}>{TIER_CONFIG[selected.tier].label}</span>
                </div>
                <button onClick={()=>setSel(null)} style={{ color:'var(--text-dim)', fontSize:20, background:'none', border:'none', cursor:'pointer' }}>×</button>
              </div>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:18 }}>
                {[
                  { l:'Prevalence', v:selected.prevalencePct+'%', c:'var(--purple)' },
                  { l:'Cases est.', v:(selected.estimatedCases/1000).toFixed(0)+'K', c:'var(--pink)' },
                  { l:'Workforce loss', v:selected.workforceLossWeeks+' wks', c:'var(--amber)' },
                  { l:'Econ burden', v:'€'+selected.economicBurdenBillEUR+'B', c:'var(--red)' },
                  { l:'Rehab access', v:selected.rehabilitationAccess+'%', c:selected.rehabilitationAccess>50?'var(--teal)':'var(--red)' },
                  { l:'LC clinics', v:selected.dedicatedClinicCount, c:'var(--text-mid)' },
                ].map(m=>(
                  <div key={m.l} style={{ background:'var(--surface2)', borderRadius:8, padding:'10px 12px', border:'1px solid var(--border)' }}>
                    <div className="lbl" style={{ marginBottom:2, fontSize:8 }}>{m.l}</div>
                    <div style={{ fontFamily:'Fira Mono', fontSize:16, fontWeight:500, color:m.c, lineHeight:1 }}>{m.v}</div>
                  </div>
                ))}
              </div>

              {/* Symptom radar */}
              <div style={{ borderTop:'1px solid var(--border)', paddingTop:14, marginBottom:16 }}>
                <div className="lbl" style={{ marginBottom:8 }}>Symptom Profile vs EU Average</div>
                <ResponsiveContainer width="100%" height={180}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="var(--border2)"/>
                    <PolarAngleAxis dataKey="symptom" tick={{ fill:'var(--text-dim)', fontSize:9, fontFamily:'Fira Mono' }}/>
                    <Radar name={selected.name} dataKey="pct" stroke="var(--purple)" fill="var(--purple)" fillOpacity={0.2}/>
                    <Radar name="EU Avg" dataKey="euAvg" stroke="var(--text-dim)" fill="var(--text-dim)" fillOpacity={0.06}/>
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Symptom bars */}
              <div style={{ borderTop:'1px solid var(--border)', paddingTop:14, marginBottom:16 }}>
                <div className="lbl" style={{ marginBottom:10 }}>Symptom Prevalence (% of LC patients)</div>
                {SYMPTOM_KEYS.map(s=>{
                  const val = selected[s.key as keyof Country] as number
                  return (
                    <div key={s.key} style={{ marginBottom:8 }}>
                      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:3 }}>
                        <span style={{ fontSize:10, color:'var(--text-mid)' }}>{s.label}</span>
                        <span style={{ fontFamily:'Fira Mono', fontSize:11, fontWeight:500, color:s.color }}>{val}%</span>
                      </div>
                      <div className="symptom-bar-track">
                        <div className="symptom-bar-fill" style={{ width:`${val}%`, background:s.color }}/>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Strategy */}
              <div style={{ borderTop:'1px solid var(--border)', paddingTop:14, marginBottom:14 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
                  <div className="lbl">National Strategy</div>
                  <span style={{ fontFamily:'Fira Mono', fontSize:11, color:selected.hasNationalStrategy?'var(--teal)':'var(--red)' }}>{selected.hasNationalStrategy?'✓ Yes':'✗ None'}</span>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <div className="lbl">Dedicated Clinics</div>
                  <span style={{ fontFamily:'Fira Mono', fontSize:11, color:'var(--text-mid)' }}>{selected.dedicatedClinicCount}</span>
                </div>
              </div>

              <div style={{ padding:12, background:'var(--surface2)', borderRadius:8, border:'1px solid var(--border)' }}>
                <div className="lbl" style={{ marginBottom:6 }}>Burden Assessment</div>
                <p style={{ fontSize:11, lineHeight:1.7, color:'var(--text-mid)' }}>
                  {selected.tier==='SEVERE' && `${selected.name} faces severe Long COVID burden with ${selected.prevalencePct}% prevalence and only ${selected.rehabilitationAccess}% rehabilitation access. The €${selected.economicBurdenBillEUR}B annual economic impact — primarily from ${selected.workforceLossWeeks} weeks average workforce loss per case — represents a significant unaddressed health emergency.`}
                  {selected.tier==='HIGH' && `${selected.name} has high Long COVID burden. With ${selected.estimatedCases.toLocaleString()}K estimated cases and ${selected.rehabilitationAccess}% rehabilitation access, significant unmet need exists. ${selected.hasNationalStrategy?'A national strategy is in place but implementation gaps remain.':'No national strategy has been adopted.'}`}
                  {selected.tier==='MODERATE' && `${selected.name} has moderate Long COVID burden with growing infrastructure response. ${selected.dedicatedClinicCount} dedicated clinics and ${selected.rehabilitationAccess}% rehabilitation access indicate system awareness, though the ${selected.prevalencePct}% prevalence still represents substantial ongoing burden.`}
                  {selected.tier==='MANAGED' && `${selected.name} is among the best-managed Long COVID responses in Europe. With ${selected.rehabilitationAccess}% rehabilitation access, ${selected.dedicatedClinicCount} dedicated clinics, ${selected.hasNationalStrategy?'a national strategy in place,':''} and relatively contained workforce loss, this system offers a reference model for others.`}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Country chips */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
          {data.map(c=>(
            <button key={c.code} onClick={()=>setSel(sel===c.code?null:c.code)} style={{ fontFamily:'Fira Mono', fontSize:9, padding:'4px 10px', borderRadius:999, border:`1px solid ${TIER_CONFIG[c.tier].color}44`, background:sel===c.code?TIER_CONFIG[c.tier].color+'22':'transparent', color:sel===c.code?TIER_CONFIG[c.tier].color:TIER_CONFIG[c.tier].color+'88', cursor:'pointer' }}>{c.code}</button>
          ))}
        </div>
        <div className="lbl" style={{ paddingTop:16, borderTop:'1px solid var(--border)', lineHeight:1.8 }}>Sources: ONS COVID-19 Infection Survey · ECDC Long COVID Report 2023 · WHO EURO estimates · National health authority data · Year: 2022-2023</div>
      </div>
    </div>
  )
}
