'use client'

import { useState } from 'react'
import { predictorData } from '../../data/predictor'
import { colleges } from '../../data/colleges'
import { iitCutoffs } from '../../data/iitCutoffs'
import { useToastStore } from '../../hooks/useToast'

function getChanceColor(chance: number) {
  if (chance > 80) return '#057A55'
  if (chance > 60) return '#F59E0B'
  return '#C81E1E'
}

type ResultRow = { name: string; loc: string; cutoff: string | number; chance: number }

function getIitChance(rank: number, close: number) {
  if (rank <= close) {
    const ratio = rank / close
    return ratio <= 0.8 ? 90 : Math.round(90 - ((ratio - 0.8) / 0.2) * 29)
  }
  return Math.round(40 - ((rank - close) / (close * 0.1)) * 25)
}

const EXAMS = ['JEE Main', 'JEE Advanced', 'CAT', 'GATE']

export default function PredictorPage() {
  const [exam, setExam] = useState('')
  const [rank, setRank] = useState('')
  const [category, setCategory] = useState('OPEN')
  const [gender, setGender] = useState('Male')
  const [state, setState] = useState('Any state')
  const [results, setResults] = useState<ResultRow[] | null>(null)
  const showToast = useToastStore(s => s.showToast)

  const run = () => {
    if (!exam || !rank || parseInt(rank) < 1) {
      showToast('Please fill in both exam and rank', 'warning')
      return
    }
    const r = parseInt(rank)
    if (exam === 'JEE Advanced') {
      const best = new Map<string, ResultRow & { close: number }>()
      iitCutoffs.forEach(c => {
        if (c.category !== category) return
        if (gender === 'Male' && c.gender === 'Female-only') return
        if (r > c.closeRank * 1.1) return
        const college = colleges.find(x => x.id === c.collegeId)
        if (!college) return
        if (state !== 'Any state' && college.state !== state) return
        const key = c.collegeId + c.branch
        const old = best.get(key)
        if (old && old.close >= c.closeRank) return
        best.set(key, {
          name: `${college.name} – ${c.branch}`,
          loc: college.location,
          cutoff: c.closeRank,
          chance: getIitChance(r, c.closeRank),
          close: c.closeRank,
        })
      })
      setResults(Array.from(best.values()).sort((a, b) => a.close - b.close))
      return
    }
    const data = predictorData[exam] ?? []
    setResults(data.filter(d => r <= d.max))
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB' }}>
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '2.5rem 1.5rem' }}>

        {/* Hero banner */}
        <div style={{
          background: 'linear-gradient(135deg, #1A56DB 0%, #7C3AED 100%)',
          borderRadius: 20, padding: '2.5rem',
          textAlign: 'center', color: 'white',
          marginBottom: '2rem',
        }}>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 36, fontWeight: 400, marginBottom: 10,
          }}>
            College Predictor
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: 16 }}>
            Enter your exam and rank to discover colleges you can get into
          </p>
        </div>

        {/* Form card */}
        <div style={{
          background: 'white', borderRadius: 20,
          border: '1px solid #E5E7EB',
          padding: '2rem 2rem 1.75rem',
          boxShadow: '0 1px 3px rgba(0,0,0,.06)',
          marginBottom: '2rem',
        }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '1.25rem', marginBottom: '1.25rem',
          }}>
            {/* Exam */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>
                Entrance Exam
              </label>
              <select
                value={exam}
                onChange={e => setExam(e.target.value)}
                style={{
                  width: '100%', padding: '11px 14px',
                  border: '1.5px solid #E5E7EB', borderRadius: 12,
                  fontSize: 14, fontFamily: 'inherit', color: '#374151',
                  background: 'white', cursor: 'pointer', outline: 'none',
                }}>
                <option value="">Select exam…</option>
                {EXAMS.map(e => <option key={e}>{e}</option>)}
              </select>
            </div>
            {/* Rank */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>
                Your Rank
              </label>
              <input
                type="number" value={rank} min={1}
                onChange={e => setRank(e.target.value)}
                placeholder="e.g. 5000"
                style={{
                  width: '100%', padding: '11px 14px',
                  border: '1.5px solid #E5E7EB', borderRadius: 12,
                  fontSize: 14, fontFamily: 'inherit', color: '#374151',
                  outline: 'none',
                }}
              />
            </div>
            {/* Category */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>
                Category
              </label>
              <select value={category} onChange={e => setCategory(e.target.value)} style={{
                width: '100%', padding: '11px 14px',
                border: '1.5px solid #E5E7EB', borderRadius: 12,
                fontSize: 14, fontFamily: 'inherit', color: '#374151',
                background: 'white', cursor: 'pointer', outline: 'none',
              }}>
                <option value="OPEN">General (OPEN)</option>
                <option value="OBC-NCL">OBC-NCL</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="EWS">EWS</option>
              </select>
            </div>
            {/* Gender */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>
                Gender
              </label>
              <select value={gender} onChange={e => setGender(e.target.value)} style={{
                width: '100%', padding: '11px 14px',
                border: '1.5px solid #E5E7EB', borderRadius: 12,
                fontSize: 14, fontFamily: 'inherit', color: '#374151',
                background: 'white', cursor: 'pointer', outline: 'none',
              }}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            {/* State */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>
                Preferred State
              </label>
              <select value={state} onChange={e => setState(e.target.value)} style={{
                width: '100%', padding: '11px 14px',
                border: '1.5px solid #E5E7EB', borderRadius: 12,
                fontSize: 14, fontFamily: 'inherit', color: '#374151',
                background: 'white', cursor: 'pointer', outline: 'none',
              }}>
                <option>Any state</option>
                <option>Delhi</option>
                <option>Maharashtra</option>
                <option>Karnataka</option>
                <option>Tamil Nadu</option>
              </select>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={run}
            style={{
              width: '100%', padding: '13px',
              background: '#1A56DB', color: 'white',
              border: 'none', borderRadius: 12,
              fontSize: 15, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 8,
            }}>
            🔍 Predict My Colleges
          </button>
        </div>

        {/* Results */}
        {results !== null && (
          results.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: '4rem 2rem',
              background: 'white', borderRadius: 20,
              border: '1px solid #E5E7EB',
            }}>
              <div style={{ fontSize: 52, marginBottom: 16 }}>😔</div>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: '#374151', marginBottom: 8 }}>No colleges found</h3>
              <p style={{ fontSize: 14, color: '#9CA3AF' }}>Your rank may be too high. Try a different exam or category.</p>
            </div>
          ) : (
            <div>
              <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 16 }}>
                Found <strong style={{ color: '#111827' }}>{results.length} college{results.length !== 1 ? 's' : ''}</strong> matching
                rank <strong style={{ color: '#1A56DB' }}>{parseInt(rank).toLocaleString()}</strong> in {exam}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {results.map((r, i) => (
                  <div
                    key={i} className="result-card"
                    style={{
                      background: 'white', border: '1.5px solid #E5E7EB',
                      borderRadius: 16, padding: '1.25rem 1.5rem',
                      display: 'flex', alignItems: 'center', gap: 16,
                      boxShadow: '0 1px 3px rgba(0,0,0,.06)',
                    }}>
                    {/* Rank badge */}
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: '#EBF2FF', color: '#1A56DB',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 18, fontWeight: 700, flexShrink: 0,
                    }}>
                      {i + 1}
                    </div>
                    {/* Info */}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>{r.name}</div>
                      <div style={{ fontSize: 13, color: '#9CA3AF', marginTop: 2 }}>📍 {r.loc}</div>
                    </div>
                    {/* Cutoff */}
                    <span style={{
                      fontSize: 12, fontWeight: 600, padding: '4px 12px',
                      borderRadius: 99, background: '#DEF7EC', color: '#057A55',
                    }}>
                      Cutoff {r.cutoff}
                    </span>
                    {/* Chance bar */}
                    <div style={{ width: 120, flexShrink: 0 }}>
                      <div style={{ textAlign: 'right', fontSize: 11, color: '#9CA3AF', marginBottom: 4 }}>
                        {r.chance}% chance
                      </div>
                      <div style={{ height: 6, background: '#F3F4F6', borderRadius: 99, overflow: 'hidden' }}>
                        <div style={{
                          height: '100%', borderRadius: 99,
                          width: `${r.chance}%`,
                          background: getChanceColor(r.chance),
                          transition: 'width 0.5s',
                        }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}