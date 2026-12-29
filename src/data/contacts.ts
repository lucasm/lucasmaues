import {
  IconAppleMusic,
  IconBluesky,
  IconCodepen,
  IconDev,
  IconDiscord,
  IconGithub,
  IconGoogle,
  IconInstagram,
  IconLastFm,
  IconLetterboxd,
  IconLinkedin,
  IconMastodon,
  IconPatreon,
  IconReddit,
  IconSpotify,
  IconSubstack,
  IconThreads,
  IconTikTok,
  IconWhatsapp,
  IconX,
  IconXbox,
  IconYoutube,
} from '@/components/Svgs'
import { IconMail } from '@tabler/icons-react'
import { createElement, ReactElement } from 'react'

export interface IContacts {
  id: string
  title: string
  url: string
  active: boolean
  icon?: ReactElement
}

export type Contacts = {
  [key: string]: IContacts
}

export const CONTACTS: Contacts = {
  email: {
    id: 'email',
    title: 'Email',
    url: 'mailto:hello@lucasmaues.com',
    active: true,
    icon: createElement(IconMail),
  },
  whatsapp: {
    id: 'whatsapp',
    title: 'WhatsApp',
    url: 'https://wa.me/5531997038007',
    active: true,
    icon: IconWhatsapp,
  },
  linkedin: {
    id: 'linkedin',
    title: 'LinkedIn',
    url: 'https://linkedin.com/in/lucas-maues-menezes',
    active: true,
    icon: createElement(IconLinkedin),
  },
  github: {
    id: 'github',
    title: 'GitHub',
    url: 'https://github.com/lucasm',
    active: true,
    icon: createElement(IconGithub),
  },
  x: {
    id: 'x',
    title: 'X',
    url: 'https://x.com/lucasmmau',
    active: true,
    icon: createElement(IconX),
  },
  youtube: {
    id: 'youtube',
    title: 'YouTube',
    url: 'https://youtube.com/@lucasmmau',
    active: true,
    icon: createElement(IconYoutube),
  },
  patreon: {
    id: 'patreon',
    title: 'Patreon',
    url: 'https://patreon.com/lucasm',
    active: true,
    icon: createElement(IconPatreon),
  },
  instagram: {
    id: 'instagram',
    title: 'Instagram',
    url: 'https://instagram.com/lucasmmau',
    active: true,
    icon: createElement(IconInstagram),
  },
  codepen: {
    id: 'codepen',
    title: 'CodePen',
    url: 'https://codepen.io/lucasm',
    active: true,
    icon: createElement(IconCodepen),
  },
  bluesky: {
    id: 'bluesky',
    title: 'Bluesky',
    url: 'https://bsky.app/profile/lucasmaues.com',
    active: true,
    icon: createElement(IconBluesky),
  },
  mastodon: {
    id: 'mastodon',
    title: 'Mastodon',
    url: 'https://mastodon.social/@lucasmaues',
    active: true,
    icon: createElement(IconMastodon),
  },
  substack: {
    id: 'substack',
    title: 'Substack',
    url: 'https://substack.com/@lucasmaues',
    active: true,
    icon: createElement(IconSubstack),
  },
  devto: {
    id: 'devto',
    title: 'DEV',
    url: 'https://dev.to/lucasm',
    active: true,
    icon: createElement(IconDev),
  },
  discord: {
    id: 'discord',
    title: 'Discord',
    url: 'https://discord.com/users/lucasmmau',
    active: true,
    icon: createElement(IconDiscord),
  },
  spotify: {
    id: 'spotify',
    title: 'Spotify',
    url: 'https://open.spotify.com/user/lucasmauess',
    active: true,
    icon: createElement(IconSpotify),
  },
  appleMusic: {
    id: 'appleMusic',
    title: 'Apple Music',
    url: 'https://music.apple.com/profile/lucasme',
    active: true,
    icon: createElement(IconAppleMusic),
  },
  letterboxd: {
    id: 'letterboxd',
    title: 'Letterboxd',
    url: 'https://letterboxd.com/lucasmaues',
    active: true,
    icon: createElement(IconLetterboxd),
  },
  threads: {
    id: 'threads',
    title: 'Threads',
    url: 'https://threads.net/@lucasmmau',
    active: true,
    icon: createElement(IconThreads),
  },
  tiktok: {
    id: 'tiktok',
    title: 'TikTok',
    url: 'https://tiktok.com/@lucasmmau',
    active: true,
    icon: createElement(IconTikTok),
  },
  reddit: {
    id: 'reddit',
    title: 'Reddit',
    url: 'https://www.reddit.com/user/lucasmaues/',
    active: true,
    icon: createElement(IconReddit),
  },
  lastfm: {
    id: 'lastfm',
    title: 'Last.fm',
    url: 'https://www.last.fm/user/lucasmauess',
    active: true,
    icon: createElement(IconLastFm),
  },
  googleDev: {
    id: 'googleDev',
    title: 'Google Developer',
    url: 'https://g.dev/lucasm',
    active: true,
    icon: createElement(IconGoogle),
  },
  xbox: {
    id: 'xbox',
    title: 'Xbox',
    url: 'https://play.xbox.com/user/lucasmmau',
    active: false,
    icon: createElement(IconXbox),
  },
}

// Opens the chat with the first message already written
export const WHATSAPP_PROJECT_URL = `${CONTACTS.whatsapp.url}?text=${encodeURIComponent(
  "Hi Lucas, I found your website and I'd like to talk about a project."
)}`

export const CONTACTS_LIST: IContacts[] = Object.values(CONTACTS)

export const getContactById = (id: string): IContacts | undefined =>
  CONTACTS[id]
