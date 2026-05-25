'use client'
import { useState } from 'react'
import { AppShell } from '@/components/layout/BottomNav'
import { MOCK_MY_DOG } from '@/lib/mock-data'
import { COLORS } from '@/lib/constants'

const ENERGY_LABELS = ['Spokojna', 'Niska', 'Umiarkowana', 'Aktywna', 'Hiperaktywna']

function EnergyBar({ level }: { level: number }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1,2,3,4,5].map(i => (
        <div key={i} style={{
          height: 6, flex: 1, borderRadius: 3,
          background: i <= level ? COLORS.orange : '#1E293B',
          transition: 'background 0.2s',
        }} />
      ))}
    </div>
  )
}

export default function ProfilePage() {
  const [dog] = useState(MOCK_MY_DOG)
  const [activeTab, setActiveTab] = useState<'pies' | 'konto'>('pies')

  const stats = [
    { label: 'Spacery', value: '24',  icon: '🗺️' },
    { label: 'Dopasowania', value: '3', icon: '🐾' },
    { label: 'Zgłoszenia', value: '2', icon: '⚠️' },
  ]

  return (
    <AppShell>
      <div style={{ height: '100%', overflowY: 'auto', background: '#0F172A' }}>
        {/* Hero */}
        <div style={{
          background: 'linear-gradient(180deg, #1E293B 0%, #0F172A 100%)',
          padding: '32px 16px 20px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
          position: 'relative',
        }}>
          {/* Dog avatar */}
          <div style={{
            width: 96, height: 96, borderRadius: '50%',
            border: '3px solid #F97316',
            overflow: 'hidden', background: '#1E293B',
            boxShadow: '0 0 0 6px rgba(249,115,22,0.15)',
          }}>
            {dog.photo_url
              ? <img src={dog.photo_url} alt={dog.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : <span style={{ fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>🐕</span>
            }
          </div>

          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: 24, fontWeight: 900, color: '#F1F5F9', fontFamily: 'Nunito, sans-serif' }}>
              {dog.name}
            </h1>
            <p style={{ fontSize: 14, color: '#94A3B8', fontFamily: 'Nunito, sans-serif' }}>
              {dog.breed} • {dog.age} lata
            </p>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 1, width: '100%', maxWidth: 320, marginTop: 4 }}>
            {stats.map(s => (
              <div key={s.label} style={{
                flex: 1, background: '#111827', padding: '10px 8px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
              }}>
                <span style={{ fontSize: 20 }}>{s.icon}</span>
                <span style={{ fontSize: 18, fontWeight: 900, color: '#F97316', fontFamily: 'Nunito, sans-serif' }}>{s.value}</span>
                <span style={{ fontSize: 10, color: '#64748B', fontFamily: 'Nunito, sans-serif' }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', background: '#111827', borderBottom: '1px solid #1E293B' }}>
          {(['pies', 'konto'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              flex: 1, padding: '12px 0', background: 'transparent', border: 'none',
              cursor: 'pointer', fontFamily: 'Nunito, sans-serif', fontWeight: 700,
              fontSize: 13, textTransform: 'capitalize',
              color: activeTab === tab ? '#F97316' : '#64748B',
              borderBottom: `2px solid ${activeTab === tab ? '#F97316' : 'transparent'}`,
              transition: 'all 0.2s',
            }}>
              {tab === 'pies' ? '🐕 Profil psa' : '👤 Konto'}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {activeTab === 'pies' ? (
            <>
              <Card>
                <Field label="Imię" value={dog.name} />
                <Field label="Rasa" value={dog.breed ?? '—'} />
                <Field label="Wiek" value={`${dog.age} lat`} />
                <Field label="Waga" value={`${dog.weight_kg} kg`} />
              </Card>

              <Card label="Poziom energii">
                <div style={{ marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: '#F97316', fontWeight: 700 }}>
                    {ENERGY_LABELS[(dog.energy_level ?? 3) - 1]} ({dog.energy_level}/5)
                  </span>
                </div>
                <EnergyBar level={dog.energy_level ?? 3} />
              </Card>

              {dog.bio && (
                <Card label="Bio">
                  <p style={{ fontSize: 14, color: '#CBD5E1', lineHeight: 1.5 }}>{dog.bio}</p>
                </Card>
              )}

              <button style={{
                background: 'linear-gradient(135deg, #F97316, #EA580C)',
                border: 'none', borderRadius: 14, padding: '14px 0',
                color: '#fff', fontWeight: 800, fontSize: 15,
                fontFamily: 'Nunito, sans-serif', cursor: 'pointer',
                width: '100%',
              }}>
                ✏️ Edytuj profil
              </button>
            </>
          ) : (
            <>
              <Card label="Konto">
                <Field label="Email" value="burek@hauspot.pl" />
                <Field label="Plan" value="HauSpot Free" />
              </Card>

              <Card label="Ustawienia">
                <ToggleRow label="Widoczny dla innych psów" defaultOn />
                <ToggleRow label="Powiadomienia o zagrożeniach" defaultOn />
                <ToggleRow label="Powiadomienia o matchach" defaultOn />
              </Card>

              <button style={{
                background: 'transparent', border: '1px solid #334155',
                borderRadius: 14, padding: '14px 0', color: '#94A3B8',
                fontWeight: 700, fontSize: 14, fontFamily: 'Nunito, sans-serif',
                cursor: 'pointer', width: '100%',
              }}>
                Wyloguj się
              </button>
            </>
          )}
        </div>
      </div>
    </AppShell>
  )
}

function Card({ children, label }: { children: React.ReactNode; label?: string }) {
  return (
    <div style={{ background: '#111827', border: '1px solid #1E293B', borderRadius: 16, overflow: 'hidden' }}>
      {label && <div style={{ padding: '10px 16px', fontSize: 11, fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #1E293B' }}>{label}</div>}
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>{children}</div>
    </div>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontSize: 13, color: '#64748B', fontFamily: 'Nunito, sans-serif' }}>{label}</span>
      <span style={{ fontSize: 14, fontWeight: 600, color: '#CBD5E1', fontFamily: 'Nunito, sans-serif' }}>{value}</span>
    </div>
  )
}

function ToggleRow({ label, defaultOn = false }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontSize: 13, color: '#CBD5E1', fontFamily: 'Nunito, sans-serif' }}>{label}</span>
      <button onClick={() => setOn(v => !v)} style={{
        width: 44, height: 24, borderRadius: 12, border: 'none',
        background: on ? '#F97316' : '#334155', cursor: 'pointer',
        position: 'relative', transition: 'background 0.2s',
      }}>
        <span style={{
          position: 'absolute', top: 2, width: 20, height: 20,
          left: on ? 22 : 2, borderRadius: '50%', background: '#fff',
          transition: 'left 0.2s',
        }} />
      </button>
    </div>
  )
}
