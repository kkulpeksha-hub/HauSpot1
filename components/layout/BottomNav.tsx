'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavItem {
  href: string
  label: string
  icon: string
  activeIcon: string
}

const NAV_ITEMS: NavItem[] = [
  { href: '/map',     label: 'Mapa',    icon: '🗺️',  activeIcon: '🗺️'  },
  { href: '/match',   label: 'Znajdź',  icon: '🐾',  activeIcon: '🐾'  },
  { href: '/chat',    label: 'Czaty',   icon: '💬',  activeIcon: '💬'  },
  { href: '/profile', label: 'Profil',  icon: '🐕',  activeIcon: '🐕'  },
]

interface AppShellProps { children: React.ReactNode; badge?: Record<string, number> }

export function AppShell({ children, badge = {} }: AppShellProps) {
  const pathname = usePathname()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh', background: '#0F172A' }}>
      {/* Page content */}
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        {children}
      </div>

      {/* Bottom nav */}
      <nav style={{
        display: 'flex', background: '#111827',
        borderTop: '1px solid #1E293B',
        paddingBottom: 'env(safe-area-inset-bottom)',
        flexShrink: 0,
      }}>
        {NAV_ITEMS.map(item => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
          const badgeCount = badge[item.href] ?? 0
          return (
            <Link key={item.href} href={item.href} style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              padding: '10px 0 8px',
              textDecoration: 'none', position: 'relative',
              transition: 'opacity 0.15s',
            }}>
              <span style={{ position: 'relative', fontSize: 22, lineHeight: 1 }}>
                {isActive ? item.activeIcon : item.icon}
                {badgeCount > 0 && (
                  <span style={{
                    position: 'absolute', top: -4, right: -6,
                    background: '#EF4444', color: '#fff',
                    borderRadius: '50%', width: 16, height: 16,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 9, fontWeight: 700, fontFamily: 'Nunito, sans-serif',
                  }}>{badgeCount > 9 ? '9+' : badgeCount}</span>
                )}
              </span>
              <span style={{
                fontSize: 10, marginTop: 3, fontFamily: 'Nunito, sans-serif', fontWeight: 700,
                color: isActive ? '#F97316' : '#64748B',
                transition: 'color 0.15s',
              }}>{item.label}</span>
              {isActive && (
                <span style={{
                  position: 'absolute', bottom: 0, left: '50%',
                  transform: 'translateX(-50%)',
                  width: 24, height: 2, background: '#F97316',
                  borderRadius: '2px 2px 0 0',
                }} />
              )}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
