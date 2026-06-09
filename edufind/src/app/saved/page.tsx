'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useSavedStore } from '../../store/savedStore'
import { useToastStore } from '../../hooks/useToast'
import { colleges } from '../../data/colleges'
import { CollegeCard } from '../../components/colleges/CollegeCard'

export default function SavedPage() {
  const { saved, clearSaved } = useSavedStore()
  const showToast = useToastStore(s => s.showToast)
  const savedColleges = colleges.filter(c => saved.has(c.id))

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB', padding: '2.5rem' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', marginBottom: '2rem',
      }}>
        <h2 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 30, fontWeight: 400, color: '#111827',
        }}>
          Saved Colleges
          {savedColleges.length > 0 && (
            <span style={{ fontSize: 18, color: '#9CA3AF', marginLeft: 10, fontFamily: 'inherit' }}>
              ({savedColleges.length})
            </span>
          )}
        </h2>
        {savedColleges.length > 0 && (
          <button
            onClick={() => { clearSaved(); showToast('Saved colleges cleared', 'info') }}
            style={{
              background: 'none', border: '1.5px solid #E5E7EB',
              padding: '8px 16px', borderRadius: 10,
              fontSize: 13, color: '#6B7280', cursor: 'pointer',
              fontFamily: 'inherit',
            }}>
            Clear all
          </button>
        )}
      </div>

      {savedColleges.length === 0 ? (
        <div style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '6rem 2rem', textAlign: 'center',
          background: 'white', borderRadius: 20,
          border: '1.5px dashed #E5E7EB',
        }}>
          <div style={{ fontSize: 56, marginBottom: 16, opacity: 0.35 }}>🔖</div>
          <h3 style={{ fontSize: 20, fontWeight: 600, color: '#374151', marginBottom: 8 }}>
            No saved colleges yet
          </h3>
          <p style={{ fontSize: 14, color: '#9CA3AF', marginBottom: 24 }}>
            Browse colleges and click Save to add them here
          </p>
          <Link href="/colleges" style={{
            display: 'inline-flex', padding: '11px 24px',
            borderRadius: 12, fontSize: 14, fontWeight: 600,
            color: 'white', background: '#1A56DB', textDecoration: 'none',
          }}>
            Browse colleges →
          </Link>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '1rem',
        }}>
          {savedColleges.map(college => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      )}
    </div>
  )
}