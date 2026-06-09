'use client'

import { useState } from 'react'
import { colleges } from '../../data/colleges'
import { useCompareStore } from '../../store/compareStore'
import { useToastStore } from '../../hooks/useToast'
import { College } from '../../types/college'

const ROWS: { label: string; get: (c: College) => string; num?: (c: College) => number; low?: boolean }[] = [
  { label: 'Type',        get: c => c.type.charAt(0).toUpperCase() + c.type.slice(1) },
  { label: 'Location',    get: c => `${c.location}, ${c.state}` },
  { label: 'Annual Fees', get: c => `₹${c.fees}`,       num: c => c.feesNum, low: true },
  { label: 'Avg Package', get: c => c.avgPkg,            num: c => parseInt(c.avgPkg) },
  { label: 'Placement %', get: c => `${c.placement}%`,  num: c => c.placement },
  { label: 'Rating',      get: c => `${c.rating} ★`,    num: c => c.rating },
]

export default function ComparePage() {
  const { compareList, toggleCompare, clearCompare } = useCompareStore()
  const showToast = useToastStore(s => s.showToast)
  const [search, setSearch] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)

  const suggestions = search.length > 0
    ? colleges.filter(c => c.name.toLowerCase().includes(search.toLowerCase())).slice(0, 5)
    : []

  const addCollege = (c: College) => {
    if (compareList.find(x => x.id === c.id)) {
      showToast('Already in comparison', 'info')
    } else if (compareList.length >= 3) {
      showToast('Max 3 colleges can be compared', 'warning')
    } else {
      toggleCompare(c)
      showToast(`${c.name} added ⚖️`, 'success')
    }
    setSearch('')
    setShowSuggestions(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB' }}>
      {/* Header */}
      <div style={{
        background: 'white',
        borderBottom: '1px solid #E5E7EB',
        padding: '1.75rem 2.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 28, fontWeight: 400, color: '#111827',
          }}>
            Compare Colleges
          </h2>
          <p style={{ color: '#6B7280', fontSize: 14, marginTop: 4 }}>
            Select up to 3 colleges to compare side-by-side
          </p>
        </div>
        <button
          onClick={() => { clearCompare(); showToast('Comparison cleared', 'info') }}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 18px', borderRadius: 12,
            border: '1.5px solid #E5E7EB', background: 'white',
            fontSize: 14, fontWeight: 500, color: '#374151',
            cursor: 'pointer', fontFamily: 'inherit',
          }}>
          🗑 Clear all
        </button>
      </div>

      {/* Body */}
      <div style={{ padding: '2rem 2.5rem' }}>
        {/* Search input */}
        <div style={{ position: 'relative', maxWidth: 520, marginBottom: '1.5rem' }}>
          <input
            type="text"
            value={search}
            onChange={e => { setSearch(e.target.value); setShowSuggestions(true) }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Add a college to compare…"
            style={{
              width: '100%',
              padding: '12px 18px',
              border: '1.5px solid #E5E7EB',
              borderRadius: 12,
              fontSize: 14, fontFamily: 'inherit',
              color: '#374151', outline: 'none',
              background: 'white',
              boxShadow: '0 1px 3px rgba(0,0,0,.06)',
            }}
            onKeyDown={e => e.key === 'Escape' && setShowSuggestions(false)}
          />
          {/* Suggestions dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'white', border: '1.5px solid #E5E7EB',
              borderRadius: 12, marginTop: 6, zIndex: 20,
              boxShadow: '0 8px 24px rgba(0,0,0,.10)',
              overflow: 'hidden',
            }}>
              {suggestions.map(c => (
                <div
                  key={c.id}
                  onClick={() => addCollege(c)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '11px 16px', cursor: 'pointer',
                    borderBottom: '1px solid #F3F4F6',
                    fontSize: 14, transition: 'background 0.1s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#F9FAFB')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'white')}
                >
                  <span style={{ fontSize: 20 }}>{c.emoji}</span>
                  <span style={{ fontWeight: 500, color: '#111827' }}>{c.name}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 12, color: '#9CA3AF' }}>{c.state}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Selected chips */}
        {compareList.length > 0 && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {compareList.map(c => (
              <div key={c.id} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: '#EBF2FF', color: '#1A56DB',
                padding: '6px 14px', borderRadius: 99,
                fontSize: 13, fontWeight: 500,
              }}>
                <span>{c.emoji}</span>
                <span>{c.name}</span>
                <button
                  onClick={() => { toggleCompare(c); showToast(`${c.name} removed`, 'info') }}
                  style={{
                    background: 'none', border: 'none',
                    color: '#1A56DB', fontSize: 18, lineHeight: 1,
                    cursor: 'pointer', padding: 0,
                  }}>×</button>
              </div>
            ))}
          </div>
        )}

        {/* Compare table or empty state */}
        {compareList.length === 0 ? (
          <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            padding: '6rem 2rem', color: '#9CA3AF',
            background: 'white', borderRadius: 20,
            border: '1.5px dashed #E5E7EB',
          }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>⚖️</div>
            <p style={{ fontSize: 15, fontWeight: 500, color: '#6B7280' }}>
              Search and add colleges above to start comparing
            </p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%', borderCollapse: 'collapse',
              background: 'white', borderRadius: 16,
              overflow: 'hidden', border: '1px solid #E5E7EB',
              boxShadow: '0 1px 3px rgba(0,0,0,.06)',
            }}>
              <thead>
                <tr>
                  <th style={{
                    textAlign: 'left', padding: '16px 18px',
                    fontSize: 12, fontWeight: 600,
                    textTransform: 'uppercase', letterSpacing: '0.05em',
                    color: '#6B7280', background: '#F9FAFB',
                    borderBottom: '1px solid #E5E7EB',
                  }}>Attribute</th>
                  {compareList.map(c => (
                    <th key={c.id} style={{
                      textAlign: 'center', padding: '16px 18px',
                      fontSize: 14, fontWeight: 600, color: '#111827',
                      background: 'white', borderBottom: '1px solid #E5E7EB',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                        <span style={{ fontSize: 22 }}>{c.emoji}</span>
                        <span>{c.name}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(({ label, get, num, low }) => {
                  const vals = compareList.map(get)
                  const nums = num ? compareList.map(num) : null
                  const bestIdx = nums
                    ? (low ? nums.indexOf(Math.min(...nums)) : nums.indexOf(Math.max(...nums)))
                    : -1
                  return (
                    <tr key={label}>
                      <td style={{
                        padding: '13px 18px', fontSize: 13,
                        color: '#6B7280', fontWeight: 500,
                        background: '#F9FAFB',
                        borderRight: '1px solid #E5E7EB',
                        borderBottom: '1px solid #F3F4F6',
                      }}>{label}</td>
                      {vals.map((v, i) => (
                        <td key={i} style={{
                          padding: '13px 18px', fontSize: 14,
                          textAlign: 'center',
                          borderBottom: '1px solid #F3F4F6',
                          color: i === bestIdx ? '#057A55' : '#374151',
                          fontWeight: i === bestIdx ? 600 : 400,
                          background: i === bestIdx ? '#F0FDF4' : 'white',
                        }}>
                          {v} {i === bestIdx && <span style={{ fontSize: 12 }}>✓</span>}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}