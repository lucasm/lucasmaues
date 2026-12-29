import CookiesPopup from '@/components/CookiesPopup'
import ScrollToTop from '@/components/ScrollToTop'
import { CookiesConsentContextProvider } from '@/contexts/CookiesConsentContext'
import { UserContextProvider } from '@/contexts/UserContext'
import { ROUTES } from '@/routes/routes'
import type { Metadata, Viewport } from 'next'
import { Gantari } from 'next/font/google'
import Script from 'next/script'
import './global.css'

const font = Gantari({
  subsets: ['latin'],
  variable: '--font-gantari',
  weight: ['400', '600'],
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#111111' },
  ],
}

const HOME = ROUTES.HOME as any

// Runs before the first paint, so the dark theme doesn't flash white on load.
// Keep in sync with getEffectiveTheme in contexts/UserContext.tsx
const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)})()`

export const metadata: Metadata = {
  title: {
    default: `${HOME.title} — ${HOME.seo}`,
    template: `%s — ${HOME.title}`,
  },
  description: HOME.description,
  applicationName: HOME.title,
  authors: [{ name: 'Lucas Maués', url: 'https://lucasmaues.com' }],
  creator: 'Lucas Maués',
  keywords: [
    'Tech Lead',
    'Senior Software Engineer',
    'Frontend Specialist',
    'Senior Frontend Developer',
    'Brazilian Software Engineer',
  ],
  openGraph: {
    title: `${HOME.title} — ${HOME.seo}`,
    description: HOME.description,
    images: [
      {
        url: HOME.image,
        width: 1200,
        height: 630,
        alt: HOME.title,
      },
    ],
    url: 'https://lucasmaues.com/',
    type: 'website',
    siteName: 'lucasmaues.com',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${HOME.title} — ${HOME.seo}`,
    description: HOME.description,
    images: [HOME.image],
    creator: '@lucasmmau',
  },
  icons: {
    icon: [
      '/favicon.ico?v=4',
      '/icon-192x192.png?v=4',
      '/icon-512x512.png?v=4',
      '/icon.svg?v=4',
    ],
    apple: '/apple-touch-icon.png?v=4',
  },
  manifest: '/manifest.webmanifest?v=4',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: HOME.title,
  },
  formatDetection: {
    telephone: false,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const isProduction: boolean =
    process.env.NEXT_PUBLIC_ENV_LUCASMDEV === 'production'

  return (
    <html
      lang="en-US"
      className={font.className}
      data-scroll-behavior="smooth"
      suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {isProduction && (
          <>
            <Script
              strategy="afterInteractive"
              src={
                'https://www.googletagmanager.com/gtag/js?id=' +
                process.env.NEXT_PUBLIC_ANALYTICS_G
              }
            />
            <Script
              id="GOOGLE-ANALYTICS"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('consent', 'default', {
                  ad_storage: 'denied',
                  ad_user_data: 'denied',
                  ad_personalization: 'denied',
                  analytics_storage: 'denied',
                  wait_for_update: 500,
                });
                gtag('config', '${process.env.NEXT_PUBLIC_ANALYTICS_G}');
              `,
              }}
            />
            <Script
              id="MICROSOFT-CLARITY"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "${process.env.NEXT_PUBLIC_ANALYTICS_MS}");
              `,
              }}
            />
          </>
        )}
      </head>
      <body>
        <ScrollToTop />
        <CookiesConsentContextProvider>
          <UserContextProvider>{children}</UserContextProvider>
          <CookiesPopup />
        </CookiesConsentContextProvider>
      </body>
    </html>
  )
}
