'use client'
import { useState, useEffect } from 'react'
import { AppShell } from '@/components/layout/BottomNav'
import { ChatList } from '@/components/chat/ChatList'
import { matchApi } from '@/lib/api'
import type { MatchListItem } from '@/types'

const MY_DOG_ID = 1  // W prod: pobierz z AuthContext

export default function ChatPage() {
  const [matches, setMatches] = useState<MatchListItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    matchApi.list().then(data => {
      setMatches(data)
      setIsLoading(false)
    }).catch(() => setIsLoading(false))
  }, [])

  const totalUnread = matches.reduce((s, m) => s + m.unread_count, 0)

  return (
    <AppShell badge={{ '/chat': totalUnread }}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#0F172A' }}>
        {/* Header */}
        <div style={{
          padding: '16px 16px 12px', background: '#111827',
          borderBottom: '1px solid #1E293B', flexShrink: 0,
        }}>
          <h1 style={{ fontSize: 20, fontWeight: 900, color: '#F1F5F9', fontFamily: 'Nunito, sans-serif' }}>
            Czaty 💬
          </h1>
          {totalUnread > 0 && (
            <p style={{ fontSize: 12, color: '#F97316', marginTop: 2, fontFamily: 'Nunito, sans-serif' }}>
              {totalUnread} nieprzeczytanych wiadomości
            </p>
          )}
        </div>

        <ChatList matches={matches} myDogId={MY_DOG_ID} isLoading={isLoading} />
      </div>
    </AppShell>
  )
}
