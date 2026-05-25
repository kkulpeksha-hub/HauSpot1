'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { authApi, tokenStore } from '@/lib/api'

export default function LoginPage() {
  const router = useRouter()
  const [mode, setMode]       = useState<'login' | 'register'>('login')
  const [email, setEmail]     = useState('')
  const [password, setPassword] = useState('')
  const [name, setName]       = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const handleSubmit = async () => {
    if (!email || !password) { setError('Wypełnij wszystkie pola'); return }
    setLoading(true); setError('')
    try {
      const res = mode === 'login'
        ? await authApi.login(email, password)
        : await authApi.register(email, password, name)
      tokenStore.set(res.access_token)
      router.push('/map')
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Błąd logowania')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', padding: '14px 16px',
    background: '#1E293B', border: '1px solid #334155',
    borderRadius: 12, color: '#F1F5F9', fontSize: 15,
    fontFamily: 'Nunito, sans-serif', outline: 'none',
    boxSizing: 'border-box' as const,
  }

  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0F172A', padding: 24, fontFamily: 'Nunito, sans-serif' }}>
      {/* Logo */}
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>🐾</div>
        <h1 style={{ fontSize: 32, fontWeight: 900, color: '#F97316', margin: 0 }}>HauSpot</h1>
        <p style={{ fontSize: 14, color: '#94A3B8', marginTop: 4 }}>Bezpieczne spacery dla Twojego psa</p>
      </div>

      {/* Card */}
      <div style={{ width: '100%', maxWidth: 380, background: '#111827', border: '1px solid #1E293B', borderRadius: 20, padding: 28 }}>
        {/* Tabs */}
        <div style={{ display: 'flex', background: '#0F172A', borderRadius: 10, padding: 4, marginBottom: 24 }}>
          {(['login', 'register'] as const).map(m => (
            <button key={m} onClick={() => setMode(m)} style={{
              flex: 1, padding: '8px 0', border: 'none', cursor: 'pointer',
              background: mode === m ? '#F97316' : 'transparent',
              color: mode === m ? '#fff' : '#64748B',
              borderRadius: 8, fontWeight: 700, fontSize: 13,
              fontFamily: 'Nunito, sans-serif', transition: 'all 0.2s',
            }}>
              {m === 'login' ? 'Zaloguj się' : 'Zarejestruj'}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {mode === 'register' && (
            <input style={inputStyle} type="text" placeholder="Twoje imię" value={name} onChange={e => setName(e.target.value)} />
          )}
          <input style={inputStyle} type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
          <input style={inputStyle} type="password" placeholder="Hasło" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSubmit()} />

          {error && <p style={{ fontSize: 12, color: '#EF4444', margin: 0 }}>{error}</p>}

          <button onClick={handleSubmit} disabled={loading} style={{
            padding: '14px 0', border: 'none', borderRadius: 12, cursor: loading ? 'wait' : 'pointer',
            background: 'linear-gradient(135deg, #F97316, #EA580C)',
            color: '#fff', fontWeight: 800, fontSize: 16,
            fontFamily: 'Nunito, sans-serif', marginTop: 4,
            opacity: loading ? 0.8 : 1,
          }}>
            {loading ? '⏳ Ładowanie…' : mode === 'login' ? 'Zaloguj się →' : 'Zarejestruj się →'}
          </button>

          <button onClick={() => { tokenStore.set('demo_token'); router.push('/map') }} style={{
            padding: '12px 0', border: '1px solid #334155', borderRadius: 12, cursor: 'pointer',
            background: 'transparent', color: '#94A3B8', fontSize: 13,
            fontFamily: 'Nunito, sans-serif', fontWeight: 600,
          }}>
            🐕 Kontynuuj jako demo
          </button>
        </div>
      </div>

      <p style={{ fontSize: 11, color: '#475569', marginTop: 24, textAlign: 'center' }}>
        HauSpot v1.0 · Projekt zaliczeniowy
      </p>
    </div>
  )
}
