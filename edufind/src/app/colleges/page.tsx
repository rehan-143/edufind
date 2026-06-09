'use client'

import { useState, useMemo } from 'react'
import { colleges } from '../../data/colleges'
import { CollegeCard } from '../../components/colleges/CollegeCard'
import { PER_PAGE } from '../../lib/constants'

const DEFAULT_FILTERS = {
  types: [] as string[],
  states: [] as string[],
  minRating: 0,
  maxFees: 1000000,
}

function toggle(arr: string[], val: string) {
  return arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]
}

const COLLEGE_TYPES = [
  { value: 'govt', label: 'Government / IIT / NIT' },
  { value: 'private', label: 'Private' },
  { value: 'deemed', label: 'Deemed University' },
]

const STATES = ['Delhi','Maharashtra','Karnataka','Tamil Nadu','West Bengal','Rajasthan']

export default function CollegesPage() {
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [sort, setSort] = useState('rating')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let list = colleges.filter(c => {
      const q = search.toLowerCase()
      if (q && !c.name.toLowerCase().includes(q) && !c.location.toLowerCase().includes(q) && !c.state.toLowerCase().includes(q)) return false
      if (filters.types.length && !filters.types.includes(c.type)) return false
      if (filters.states.length && !filters.states.includes(c.state)) return false
      if (filters.minRating && c.rating < filters.minRating) return false
      if (c.feesNum > filters.maxFees) return false
      return true
    })
    if (sort === 'rating') list.sort((a,b) => b.rating - a.rating)
    else if (sort === 'fees-asc') list.sort((a,b) => a.feesNum - b.feesNum)
    else if (sort === 'fees-desc') list.sort((a,b) => b.feesNum - a.feesNum)
    else list.sort((a,b) => a.name.localeCompare(b.name))
    return list
  }, [search, filters, sort])

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paged = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE)

  const clearFilters = () => { setFilters(DEFAULT_FILTERS); setSearch(''); setPage(1) }

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB' }}>

      {/* ── HERO ── */}
      <div
        className="hero-pattern"
        style={{
          background: 'linear-gradient(135deg, #1340A8 0%, #1A56DB 50%, #2563EB 100%)',
          padding: '4rem 2rem 3rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Badge */}
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)',
            padding: '4px 16px', borderRadius: 99, fontSize: 13,
            marginBottom: 20, border: '1px solid rgba(255,255,255,0.2)',
          }}>
            <span style={{ width:6, height:6, background:'currentColor', borderRadius:'50%', display:'inline-block' }} />
            Updated for 2026–27 admissions
          </span>

          {/* Heading */}
          <h1 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(32px, 5vw, 52px)',
            color: 'white',
            lineHeight: 1.15,
            marginBottom: 12,
          }}>
            Find your <em>perfect</em><br />college in India
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.75)', marginBottom: 32 }}>
            Compare 500+ colleges — fees, placements, cutoffs, reviews
          </p>

          {/* Search bar */}
          <div style={{ maxWidth: 580, margin: '0 auto', position: 'relative' }}>
            <svg style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }}
              width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text" value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }}
              placeholder="Search by college name, city, course…"
              style={{
                width: '100%', padding: '14px 140px 14px 48px',
                borderRadius: 16, border: '2px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.12)', color: 'white',
                fontSize: 15, fontFamily: 'inherit', backdropFilter: 'blur(10px)',
                outline: 'none',
              }}
            />
            <button style={{
              position:'absolute', right:8, top:'50%', transform:'translateY(-50%)',
              background:'white', color:'#1A56DB', border:'none',
              padding: '8px 20px', borderRadius: 10,
              fontSize: 14, fontWeight: 600, cursor:'pointer', fontFamily:'inherit',
            }}>Search</button>
          </div>

          {/* Stats */}
          <div style={{ display:'flex', justifyContent:'center', gap: 40, marginTop: 32, flexWrap:'wrap' }}>
            {[['500+','colleges'],['20+','states'],['4 exams','covered'],['Free','to use']].map(([v,l]) => (
              <div key={l} style={{ color:'rgba(255,255,255,0.8)', fontSize:14, textAlign:'center' }}>
                <strong style={{ display:'block', fontSize:22, color:'white', fontWeight:600 }}>{v}</strong>{l}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── LAYOUT: SIDEBAR + GRID ── */}
      <div style={{ display:'flex' }}>

        {/* Sidebar */}
        <aside style={{
          width: 260, flexShrink: 0,
          background: 'white',
          borderRight: '1px solid #E5E7EB',
          padding: '1.5rem',
          position: 'sticky', top: 64,
          height: 'calc(100vh - 64px)',
          overflowY: 'auto',
        }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 20 }}>
            <span style={{ fontSize:11, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em', color:'#9CA3AF' }}>Filters</span>
            <button onClick={clearFilters} style={{ fontSize:12, fontWeight:500, color:'#1A56DB', background:'none', border:'none', cursor:'pointer' }}>Clear all</button>
          </div>

          {/* Type */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize:13, fontWeight:600, color:'#374151', marginBottom:8 }}>College type</div>
            {COLLEGE_TYPES.map(({ value, label }) => (
              <label key={value} style={{ display:'flex', alignItems:'center', gap:10, padding:'6px 8px', borderRadius:6, cursor:'pointer', fontSize:13, color:'#4B5563' }}>
                <input type="checkbox" checked={filters.types.includes(value)}
                  onChange={() => setFilters(f => ({ ...f, types: toggle(f.types, value) }))}
                  style={{ accentColor:'#1A56DB', width:15, height:15 }} />
                {label}
              </label>
            ))}
          </div>

          <div style={{ height:1, background:'#F3F4F6', margin:'12px 0' }} />

          {/* State */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize:13, fontWeight:600, color:'#374151', marginBottom:8 }}>State</div>
            {STATES.map(s => (
              <label key={s} style={{ display:'flex', alignItems:'center', gap:10, padding:'6px 8px', borderRadius:6, cursor:'pointer', fontSize:13, color:'#4B5563' }}>
                <input type="checkbox" checked={filters.states.includes(s)}
                  onChange={() => setFilters(f => ({ ...f, states: toggle(f.states, s) }))}
                  style={{ accentColor:'#1A56DB', width:15, height:15 }} />
                {s}
              </label>
            ))}
          </div>

          <div style={{ height:1, background:'#F3F4F6', margin:'12px 0' }} />

          {/* Rating */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize:13, fontWeight:600, color:'#374151', marginBottom:8 }}>Minimum rating</div>
            {[{v:0,l:'Any rating'},{v:4.5,l:'4.5+ ★'},{v:4.0,l:'4.0+ ★'},{v:3.5,l:'3.5+ ★'}].map(({v,l}) => (
              <label key={v} style={{ display:'flex', alignItems:'center', gap:10, padding:'6px 8px', borderRadius:6, cursor:'pointer', fontSize:13, color:'#4B5563' }}>
                <input type="radio" name="rating" checked={filters.minRating === v}
                  onChange={() => setFilters(f => ({ ...f, minRating: v }))}
                  style={{ accentColor:'#1A56DB' }} />
                {l}
              </label>
            ))}
          </div>

          <div style={{ height:1, background:'#F3F4F6', margin:'12px 0' }} />

          {/* Fees */}
          <div>
            <div style={{ fontSize:13, fontWeight:600, color:'#374151', marginBottom:8 }}>Max annual fees</div>
            <input type="range" min={50000} max={1000000} step={50000}
              value={filters.maxFees}
              onChange={e => setFilters(f => ({ ...f, maxFees: parseInt(e.target.value) }))}
              style={{ width:'100%', accentColor:'#1A56DB' }} />
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, color:'#6B7280', marginTop:4 }}>
              <span>₹50K</span>
              <span style={{ color:'#1A56DB', fontWeight:600 }}>
                {filters.maxFees >= 1000000 ? 'Any' : `₹${(filters.maxFees/100000).toFixed(1)}L`}
              </span>
              <span>₹10L</span>
            </div>
          </div>
        </aside>

        {/* Main grid */}
        <div style={{ flex:1, padding: '1.5rem' }}>
          {/* Results header */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
            <div style={{ fontSize:14, color:'#6B7280' }}>
              Showing <strong style={{ color:'#111827' }}>{filtered.length}</strong> colleges
            </div>
            <select value={sort} onChange={e => { setSort(e.target.value); setPage(1) }}
              style={{
                padding:'7px 12px', borderRadius:10,
                border:'1px solid #E5E7EB', fontSize:13,
                background:'white', color:'#374151',
                fontFamily:'inherit', cursor:'pointer',
              }}>
              <option value="rating">Sort: Top rated</option>
              <option value="fees-asc">Sort: Fees (low to high)</option>
              <option value="fees-desc">Sort: Fees (high to low)</option>
              <option value="name">Sort: A–Z</option>
            </select>
          </div>

          {/* College cards grid */}
          {paged.length === 0 ? (
            <div style={{ textAlign:'center', padding:'4rem 2rem', color:'#9CA3AF' }}>
              <div style={{ fontSize:48, marginBottom:12, opacity:0.4 }}>🔍</div>
              <h3 style={{ fontSize:17, color:'#6B7280', marginBottom:8 }}>No colleges found</h3>
              <p style={{ fontSize:14 }}>Try different filters or search terms</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '1rem',
            }}>
              {paged.map(c => <CollegeCard key={c.id} college={c} />)}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display:'flex', justifyContent:'center', gap:6, marginTop:32 }}>
              {Array.from({length:totalPages},(_,i)=>i+1).map(p => (
                <button key={p} onClick={() => { setPage(p); window.scrollTo(0,200) }}
                  style={{
                    width:36, height:36, borderRadius:10,
                    border: p===page ? 'none' : '1px solid #E5E7EB',
                    background: p===page ? '#1A56DB' : 'white',
                    color: p===page ? 'white' : '#4B5563',
                    fontSize:13, fontWeight:500, cursor:'pointer', fontFamily:'inherit',
                  }}>
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}