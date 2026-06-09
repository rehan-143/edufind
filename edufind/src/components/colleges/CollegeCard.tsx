'use client'

import { useRouter } from 'next/navigation'
import { College } from '../../types/college'
import { useSavedStore } from '../../store/savedStore'
import { useCompareStore } from '../../store/compareStore'
import { useToastStore } from '../../hooks/useToast'

const BADGE_STYLES: Record<string, { bg: string; color: string }> = {
  govt:    { bg: '#EBF2FF', color: '#1A56DB' },
  private: { bg: '#EDEBFE', color: '#5521B5' },
  deemed:  { bg: '#FEF3C7', color: '#B45309' },
}

export function CollegeCard({ college }: { college: College }) {
  const router = useRouter()
  const showToast = useToastStore(s => s.showToast)
  const { toggleSave, isSaved } = useSavedStore()
  const { toggleCompare, isCompared, compareList } = useCompareStore()

  const saved = isSaved(college.id)
  const compared = isCompared(college.id)
  const badge = BADGE_STYLES[college.type] ?? BADGE_STYLES.govt

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleSave(college)
    showToast(isSaved(college.id) ? 'Removed from saved' : 'College saved! 🔖', isSaved(college.id) ? 'info' : 'success')
  }

  const handleCompare = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!compared && compareList.length >= 3) {
      showToast('Max 3 colleges can be compared', 'warning')
      return
    }
    toggleCompare(college)
    showToast(compared ? `${college.name} removed` : `${college.name} added to compare ⚖️`, compared ? 'info' : 'success')
  }

  return (
    <div
      className="college-card"
      onClick={() => router.push(`/colleges/${college.id}`)}
      style={{
        background: 'white',
        border: '1px solid #E5E7EB',
        borderRadius: 16,
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 1px 3px rgba(0,0,0,.08)',
      }}
    >
      {/* Card header with emoji */}
      <div style={{
        height: 80,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `${college.bg}20`,
        position: 'relative',
      }}>
        <span style={{ fontSize: 36 }}>{college.emoji}</span>
        <span style={{
          position: 'absolute', top: 8, left: 8,
          fontSize: 10, fontWeight: 600,
          padding: '2px 8px', borderRadius: 99,
          textTransform: 'uppercase', letterSpacing: '0.04em',
          background: badge.bg, color: badge.color,
        }}>
          {college.type}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: '12px 14px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 3 }}>{college.name}</div>
        <div style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          {college.location}, {college.state}
        </div>

        {/* Stats row */}
        <div style={{
          display: 'flex', border: '1px solid #F3F4F6',
          borderRadius: 8, overflow: 'hidden', marginBottom: 10,
        }}>
          {[
            { val: `₹${college.fees}`, key: 'Annual fees' },
            { val: college.avgPkg,     key: 'Avg package' },
            { val: `${college.placement}%`, key: 'Placed' },
          ].map(({ val, key }, i) => (
            <div key={i} style={{
              flex: 1, textAlign: 'center', padding: '6px 4px',
              borderRight: i < 2 ? '1px solid #F3F4F6' : 'none',
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1F2937' }}>{val}</div>
              <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 1 }}>{key}</div>
            </div>
          ))}
        </div>

        {/* Rating */}
        <div style={{ display:'flex', alignItems:'center', gap:4, fontSize:13 }}>
          <span style={{ color: '#F59E0B' }}>{'★'.repeat(Math.round(college.rating))}</span>
          <span style={{ fontWeight: 600, color: '#1F2937' }}>{college.rating}</span>
          <span style={{ color: '#9CA3AF', fontSize: 12 }}>({Math.floor(college.id * 97 + 200)} reviews)</span>
        </div>
      </div>

      {/* Action buttons */}
      <div style={{
        display: 'flex', gap: 6,
        padding: '10px 14px',
        borderTop: '1px solid #F3F4F6',
        marginTop: 'auto',
      }}>
        <button
          onClick={handleSave}
          style={{
            flex: 1, padding: '7px 8px', borderRadius: 6,
            fontSize: 12, fontWeight: 500, cursor: 'pointer',
            border: `1px solid ${saved ? '#D1E2FF' : '#E5E7EB'}`,
            background: saved ? '#EBF2FF' : 'transparent',
            color: saved ? '#1A56DB' : '#6B7280',
            fontFamily: 'inherit', transition: 'all 0.15s',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
          }}>
          {saved ? '✓ Saved' : '🔖 Save'}
        </button>
        <button
          onClick={handleCompare}
          style={{
            flex: 1, padding: '7px 8px', borderRadius: 6,
            fontSize: 12, fontWeight: 500, cursor: 'pointer',
            border: `1px solid ${compared ? '#DEF7EC' : '#E5E7EB'}`,
            background: compared ? '#DEF7EC' : 'transparent',
            color: compared ? '#057A55' : '#6B7280',
            fontFamily: 'inherit', transition: 'all 0.15s',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
          }}>
          {compared ? '✓ Added' : '⚖️ Compare'}
        </button>
      </div>
    </div>
  )
}