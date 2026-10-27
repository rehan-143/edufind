'use client'

import { useState, useRef, useEffect } from 'react'

type Msg = { role: 'user' | 'model'; text: string }

const STARTERS = [
  'My JEE Advanced rank is 3000, OPEN category, male. Which branches can I get?',
  'Which IITs can I get for CSE with rank 1500, OPEN, female?',
]

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading, open])

  const send = async (text: string) => {
    const t = text.trim()
    if (!t || loading) return
    const next: Msg[] = [...messages, { role: 'user', text: t }]
    setMessages(next)
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      })
      const data = await res.json()
      setMessages([...next, { role: 'model', text: data.reply ?? data.error ?? 'Something went wrong.' }])
    } catch {
      setMessages([...next, { role: 'model', text: 'Could not reach the server. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {open && (
        <div style={{
          position: 'fixed', right: 20, bottom: 88, zIndex: 1000,
          width: 'min(380px, calc(100vw - 32px))', height: 520,
          maxHeight: 'calc(100vh - 120px)',
          background: 'white', borderRadius: 20,
          border: '1px solid #E5E7EB',
          boxShadow: '0 10px 30px rgba(0,0,0,.18)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden',
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #1A56DB 0%, #7C3AED 100%)',
            color: 'white', padding: '14px 18px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>Ask EduFind</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>IIT branch suggestions from your rank</div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" style={{
              background: 'none', border: 'none', color: 'white',
              fontSize: 22, cursor: 'pointer', lineHeight: 1,
            }}>
              ×
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {messages.length === 0 && (
              <div>
                <div style={{ background: '#F3F4F6', color: '#374151', borderRadius: 14, padding: '10px 14px', fontSize: 13, marginBottom: 12 }}>
                  Hi! Tell me your JEE Advanced rank, category and gender, and I will suggest IIT branches.
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {STARTERS.map(s => (
                    <button key={s} onClick={() => send(s)} style={{
                      textAlign: 'left', padding: '8px 12px',
                      border: '1.5px solid #E5E7EB', borderRadius: 12,
                      background: 'white', color: '#1A56DB',
                      fontSize: 12, fontFamily: 'inherit', cursor: 'pointer',
                    }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                background: m.role === 'user' ? '#1A56DB' : '#F3F4F6',
                color: m.role === 'user' ? 'white' : '#111827',
                borderRadius: 14, padding: '8px 12px',
                fontSize: 13, maxWidth: '88%', whiteSpace: 'pre-wrap',
              }}>
                {m.text.replace(/\*\*/g, '')}
              </div>
            ))}
            {loading && (
              <div style={{ alignSelf: 'flex-start', background: '#F3F4F6', color: '#6B7280', borderRadius: 14, padding: '8px 12px', fontSize: 13 }}>
                Thinking…
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div style={{ display: 'flex', gap: 8, padding: '10px 12px', borderTop: '1px solid #E5E7EB' }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') send(input) }}
              placeholder="Rank 3000, OPEN, male…"
              style={{
                flex: 1, padding: '9px 12px',
                border: '1.5px solid #E5E7EB', borderRadius: 12,
                fontSize: 13, fontFamily: 'inherit', color: '#374151', outline: 'none',
              }}
            />
            <button onClick={() => send(input)} disabled={loading} style={{
              padding: '9px 16px', background: '#1A56DB', color: 'white',
              border: 'none', borderRadius: 12, fontSize: 13, fontWeight: 600,
              cursor: loading ? 'default' : 'pointer', fontFamily: 'inherit',
              opacity: loading ? 0.6 : 1,
            }}>
              Send
            </button>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        style={{
          position: 'fixed', right: 20, bottom: 20, zIndex: 1000,
          width: 56, height: 56, borderRadius: '50%',
          background: '#1A56DB', color: 'white', border: 'none',
          fontSize: 26, cursor: 'pointer',
          boxShadow: '0 6px 20px rgba(26,86,219,.45)',
        }}>
        {open ? '×' : '💬'}
      </button>
    </>
  )
}