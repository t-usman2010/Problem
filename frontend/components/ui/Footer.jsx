'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MapPin, ArrowUp } from 'lucide-react'
import { useTranslations } from '@/context/LocaleContext'

// Clean SVG brand icons
function GithubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function LinkedinIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.74v-8.37H5.07v8.37h2.78z" />
    </svg>
  )
}

function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

function TwitterXIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/t-usman2010',
    icon: GithubIcon,
    hoverClass: 'hover:text-[#f0f6fc] hover:border-[#30363d]'
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/t-usman2010',
    icon: LinkedinIcon,
    hoverClass: 'hover:text-[#0a66c2] hover:border-[#0a66c2]/40'
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/ofx_taha',
    icon: InstagramIcon,
    hoverClass: 'hover:text-[#e4405f] hover:border-[#e4405f]/40'
  },
]

export default function Footer() {
  const pathname = usePathname()
  const tCommon = useTranslations('common')

  // Do not render footer on the full-screen interactive Leaflet map canvas
  if (pathname === '/map') {
    return null
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const navLinks = [
    { href: '/map', label: 'Live Map' },
    { href: '/reports', label: 'Reports' },
    { href: '/report', label: 'Report Issue' },
    { href: '/about', label: 'About' },
    { href: '/help', label: 'Help & FAQ' }
  ]

  return (
    <footer
      role="contentinfo"
      aria-label="Site Footer"
      className="relative z-10 border-t border-[#21262d]/80 bg-[#06080d]/90 backdrop-blur-md text-[#7d8590]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-[#21262d]/60">
          
          {/* Brand & Mission Statement */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-start">
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#58a6ff] to-[#bc8cff] shadow-md group-hover:scale-105 transition-transform duration-200">
                <MapPin className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-bold text-[#f0f6fc] tracking-tight group-hover:text-[#58a6ff] transition-colors">
                {tCommon('appName', { defaultValue: 'CivicReport' })}
              </span>
            </Link>
            <span className="hidden sm:inline text-[#30363d]">•</span>
            <p className="text-xs text-[#7d8590] max-w-sm">
              Empowering communities with transparent civic issue reporting and real-time tracking.
            </p>
          </div>

          {/* Clean Essential Links */}
          <nav className="flex items-center gap-5 sm:gap-6 flex-wrap justify-center text-xs font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#7d8590] hover:text-[#58a6ff] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Sub-bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-[#484f58] text-center sm:text-start">
            © {new Date().getFullYear()} CivicReport. All rights reserved.
          </p>

          {/* Social Media Links */}
          <div className="flex items-center gap-2.5" aria-label="Social media links">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className={`flex h-8 w-8 items-center justify-center rounded-xl bg-[#161b22] border border-[#21262d] text-[#7d8590] ${social.hoverClass} hover:bg-[#21262d]/50 transition-all duration-200 hover:scale-105 cursor-pointer`}
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#161b22] border border-[#21262d] text-[#7d8590] hover:border-[#30363d] hover:text-[#f0f6fc] transition-all text-xs font-medium cursor-pointer"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  )
}
