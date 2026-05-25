'use client'
import { useState, useCallback, useMemo } from 'react'
import type { DangerReport, Coordinates, DogPublic } from '@/types'
import dynamic from 'next/dynamic'
import { DangerAlert }      from '@/components/danger/DangerAlert'
import { ReportDangerForm } from '@/components/danger/ReportDangerForm'
import { useGeolocation }   from '@/hooks/useGeolocation'
import { AppShell }         from '@/components/layout/BottomNav'

const MapLoader = dynamic(() => import('@/components/map/MapLoader').then(m => m.MapLoader), { ssr: false })

const MOCK_DOG: DogPublic = {
  id: 1, user_id: 1, name: 'Burek', breed: 'Golden Retriever',
  age: 3, weight_kg: 32.5, energy_level: 5, energy_label: 'Hiperaktywny',
  photo_url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=200&q=80',
  bio: null, is_visible: true,
}

export default function MapPage() {
  const [showReport,       setShowReport]      = useState(false)
  const [clickedPosition,  setClickedPosition] = useState<Coordinates | null>(null)
  const [alertDismissed,   setAlertDismissed]  = useState(false)
  const [simulatedPos,     setSimulatedPos]    = useState<Coordinates | null>(null)

  const onGeofenceAlert = useCallback(() => { setAlertDismissed(false) }, [])

  const { position, status, error, nearbyDangers, geofenceTrigger, closestDangerM, isUpdatingBackend } =
    useGeolocation({ dogId: MOCK_DOG.id, onGeofenceAlert })

  const activePosition = simulatedPos ?? position

  const activeDangerIds = useMemo<Set<number>>(() => {
    if (!geofenceTrigger) return new Set()
    return new Set(nearbyDangers.map(d => d.id))
  }, [geofenceTrigger, nearbyDangers])

  const handleMapClick    = useCallback((c: Coordinates) => { setClickedPosition(c); setShowReport(true) }, [])
  const handleDogDragEnd  = useCallback((c: Coordinates) => setSimulatedPos(c), [])
  const handleReportClose = useCallback(() => { setShowReport(false); setClickedPosition(null) }, [])

  return (
    <AppShell>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#0F172A' }}>
        {/* GPS status bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px', background: '#111827', borderBottom: '1px solid #1E293B', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: status === 'active' ? '#10B981' : status === 'acquiring' ? '#F97316' : '#EF4444', display: 'inline-block' }} />
            <span style={{ fontSize: 11, color: '#94A3B8', fontFamily: 'Nunito, sans-serif' }}>
              {status === 'active' && activePosition
                ? `LAT: ${activePosition.lat.toFixed(6)} | LNG: ${activePosition.lng.toFixed(6)}`
                : status === 'acquiring' ? 'Pobieranie GPS…'
                : status === 'denied' ? 'GPS niedostępny (demo)'
                : error ?? 'Inicjalizacja…'}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {isUpdatingBackend && <span style={{ fontSize: 10, color: '#F97316' }}>↑ sync</span>}
            {closestDangerM != null && <span style={{ fontSize: 10, color: '#EF4444', fontWeight: 700 }}>⚠ {Math.round(closestDangerM)}m</span>}
            <button onClick={() => { setClickedPosition(activePosition); setShowReport(true) }} style={{ background: '#F97316', border: 'none', borderRadius: 8, padding: '4px 10px', color: '#fff', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito, sans-serif' }}>
              + Zgłoś
            </button>
          </div>
        </div>

        {/* Map area */}
        <div style={{ flex: 1, position: 'relative', minHeight: 0 }}>
          <DangerAlert dangers={nearbyDangers} visible={geofenceTrigger && !alertDismissed} onDismiss={() => setAlertDismissed(true)} position="overlay" />

          <MapLoader
            dogPosition={activePosition} activeDog={MOCK_DOG} dangers={nearbyDangers}
            activeDangerIds={activeDangerIds} onMapClick={handleMapClick}
            onDogDragEnd={handleDogDragEnd}
            draggable={status === 'denied' || status === 'error'}
            followDog={status === 'active'}
          />

          {showReport && (
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: 16 }}
              onClick={e => { if (e.target === e.currentTarget) handleReportClose() }}>
              <ReportDangerForm gpsPosition={activePosition ?? undefined} clickedPosition={clickedPosition ?? undefined}
                onSuccess={() => handleReportClose()} onClose={handleReportClose} />
            </div>
          )}
        </div>

        {/* Status bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 16px', background: '#111827', borderTop: '1px solid #1E293B', flexShrink: 0 }}>
          <span style={{ fontSize: 10, color: '#64748B', fontFamily: 'Nunito, sans-serif' }}>🐾 {MOCK_DOG.name} ({MOCK_DOG.breed})</span>
          <span style={{ fontSize: 10, color: '#64748B', fontFamily: 'Nunito, sans-serif' }}>Zagrożenia: <strong style={{ color: nearbyDangers.length ? '#EF4444' : '#10B981' }}>{nearbyDangers.length}</strong></span>
          <span style={{ fontSize: 10, color: '#64748B', fontFamily: 'Nunito, sans-serif' }}>Geofencing: <strong style={{ color: '#F97316' }}>500m</strong></span>
        </div>
      </div>
    </AppShell>
  )
}
