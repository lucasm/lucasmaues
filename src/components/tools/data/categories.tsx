import {
  IconAccessible,
  IconArchive,
  IconClock,
  IconCode,
  IconCube,
  IconDevices,
  IconFileText,
  IconGauge,
  IconLeaf,
  IconLink,
  IconLock,
  IconMessageChatbot,
  IconPalette,
  IconPhotoDown,
  IconSearch,
  IconShield,
  IconSparkles,
  IconStack2,
  IconTrendingUp,
  IconTypeface,
  IconWorld,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'

export interface Tool {
  slug: string
  title: string
  description: string
  icon: ReactNode
}

export const TOOLS: Tool[] = [
  {
    slug: 'domain-info-checker',
    title: 'Domain Info Checker',
    description:
      'Inspect domain name details, WHOIS information, DNS records, IP addresses, and registration availability.',
    icon: <IconWorld />,
  },
  {
    slug: 'security-vulnerability-scanner',
    title: 'Security & Vulnerability Scanner',
    description:
      'Scan HTTP security headers, SSL certificates, malware, and more web vulnerabilities.',
    icon: <IconShield />,
  },
  {
    slug: 'performance-speed-tester',
    title: 'Performance & Speed Tester',
    description:
      'Measure page load time on browsers and agents, Core Web Vitals, and optimization opportunities.',
    icon: <IconGauge />,
  },
  {
    slug: 'uptime-status-checker',
    title: 'Uptime & Status Checker',
    description:
      'Check real-time website and services availability, HTTP response codes, and global latency.',
    icon: <IconClock />,
  },
  {
    slug: 'accessibility-ux-checker',
    title: 'Accessibility & UX Checker',
    description:
      'Audit WCAG accessibility compliance, contrast, semantic HTML, and usability issues.',
    icon: <IconAccessible />,
  },
  {
    slug: 'seo-meta-tags-checker',
    title: 'SEO & Meta Tags Checker',
    description:
      'Inspect meta tags and Open Graph cards for social media sharing, search engine, and AI visibility.',
    icon: <IconSearch />,
  },
  {
    slug: 'geo-ai-audit-checker',
    title: 'GEO & Artificial Intelligence Checker',
    description:
      'Audit Generative Engine Optimization (GEO) to see how well AI models and agents can discover, crawl, and cite website content via WebMCP, llms.txt, robots.txt, and more.',
    icon: <IconMessageChatbot />,
  },
  {
    slug: 'web-standards-structured-data-validator',
    title: 'Web Standards & Structured Data Validator',
    description:
      'Validate Schema.org JSON-LD structured data for rich snippets, HTML/CSS markup, and W3C standards best practices.',
    icon: <IconCode />,
  },
  {
    slug: 'api-endpoint-tester',
    title: 'API Endpoint Tester',
    description:
      'Test API endpoint availability, latency, headers, and HTTP status responses.',
    icon: <IconCube />,
  },
  {
    slug: 'traffic-market-analyzer',
    title: 'Traffic & Market Analyzer',
    description:
      'Check estimated website traffic, audience sources, and competitor positioning.',
    icon: <IconTrendingUp />,
  },
  {
    slug: 'privacy-compliance-checker',
    title: 'Privacy Compliance Checker',
    description:
      'Audit privacy policies, cookie consent banners, and tracking scripts against GDPR, CCPA, and LGPD.',
    icon: <IconFileText />,
  },
  {
    slug: 'green-energy-carbon-footprint-analyzer',
    title: 'Green Energy & Carbon Footprint Analyzer',
    description:
      'Analyze a website’s estimated CO2 emissions, green hosting status, and environmental impact.',
    icon: <IconLeaf />,
  },
  {
    slug: 'technology-stack-detector',
    title: 'Technology Stack Detector',
    description:
      'Detect runtime language, frameworks, CMS, analytics, CDN, and hosting technologies used by any website.',
    icon: <IconStack2 />,
  },
  {
    slug: 'pwa-checker',
    title: 'Progressive Web App (PWA) Checker',
    description:
      'Verify Progressive Web App (PWA) readiness, including icons, web manifest, service worker, offline support, screenshots, installation capabilities, and more.',
    icon: <IconDevices />,
  },
  {
    slug: 'broken-links-checker',
    title: 'Broken Links Checker',
    description:
      'Find dead links, redirect chains, canonical issues, and HTTP error status codes.',
    icon: <IconLink />,
  },
  {
    slug: 'ai-content-detector',
    title: 'AI Content Detector',
    description:
      'Analyze web pages for AI-generated text patterns, originality, and duplicate content.',
    icon: <IconSparkles />,
  },
  {
    slug: 'website-history-archive',
    title: 'Website History & Archive',
    description:
      'Explore historical snapshots, past design changes, and archived versions of a domain.',
    icon: <IconArchive />,
  },
  {
    slug: 'image-extractor',
    title: 'Image Extractor',
    description:
      'Extract and download images, icons, and SVGs from web pages, including dimensions and file formats.',
    icon: <IconPhotoDown />,
  },
  {
    slug: 'font-typeface-checker',
    title: 'Font & Typeface Checker',
    description:
      'Identify font families, weights, sizes, and web font providers used across any website.',
    icon: <IconTypeface />,
  },
  {
    slug: 'color-palette-extractor',
    title: 'Color Palette Extractor',
    description:
      'Extract primary colors, CSS variables, gradients, and contrast ratios used across a website.',
    icon: <IconPalette />,
  },
  {
    slug: 'crypto-encoder-decoder',
    title: 'Crypto Encoder & Decoder',
    description:
      'Encode, decode, hash, and inspect URLs, Base64, JWT tokens, HTML entities, SHA hashes, and AES payloads locally in your browser.',
    icon: <IconLock />,
  },
]

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((tool) => tool.slug === slug)
}
