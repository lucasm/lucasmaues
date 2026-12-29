import { ROUTES } from '@/routes/routes'
import { IconSparkle } from '@tabler/icons-react'
import { ImageResponse } from 'next/og'

export function createSocialImage(title: string, description: string) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ffe897',
        fontFamily: 'var(--font)',
        color: '#24231f',
        padding: 48,
      }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#ffffff',
          borderRadius: 28,
          padding: '56px 64px',
        }}>
        <div
          style={{
            display: 'flex',
            fontSize: 24,
            fontWeight: 700,
            color: '#51451d',
            letterSpacing: 1,
          }}>
          <IconSparkle size={64} color="#000" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 72,
              lineHeight: 1.08,
              fontWeight: 600,
              fontFamily: 'var(--font)',
              letterSpacing: -2,
            }}>
            {title}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 30,
              lineHeight: 1.35,
              color: '#55534d',
            }}>
            {description}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 22,
            fontWeight: 600,
            color: '#77746b',
          }}>
          lucasmaues.com{ROUTES.TOOLS.path}
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    }
  )
}
