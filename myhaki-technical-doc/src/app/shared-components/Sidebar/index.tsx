'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSidebar } from '@/app/context/SidebarContext'

/* icons (wrapped) */
import { FaEye, FaReact, FaAndroid, FaSearch } from 'react-icons/fa'
import { TiHome } from 'react-icons/ti'
import { HiServerStack } from 'react-icons/hi2'
import { FaBrain } from 'react-icons/fa'
import { RiVerifiedBadgeFill } from 'react-icons/ri'
import { IoNotifications, IoChevronBackOutline, IoChevronForwardOutline } from 'react-icons/io5'

type NavItem = {
  title: string
  href: string
  icon: React.ReactNode
}

const sections: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Getting started',
    items: [
      { title: 'Overview', href: '/overview', icon: <span className="w-5 h-5 flex items-center justify-center text-[#621616]"><FaEye size={18} /></span> },
      { title: 'Home', href: '/', icon: <span className="w-5 h-5 flex items-center justify-center text-[#621616]"><TiHome size={18} /></span> },
    ],
  },
  {
    heading: 'Frontend development',
    items: [
      { title: 'Dashboard (Next.js)', href: '/dashboard', icon: <span className="w-5 h-5 flex items-center justify-center text-[#A87352]"><FaReact size={18} /></span> },
      { title: 'Mobile App (Kotlin)', href: '/mobile', icon: <span className="w-5 h-5 flex items-center justify-center text-[#A87352]"><FaAndroid size={18} /></span> },
    ],
  },
  {
    heading: 'Backend & infrastructure',
    items: [
      { title: 'Backend API', href: '/backend', icon: <span className="w-5 h-5 flex items-center justify-center text-[#621616]"><HiServerStack size={18} /></span> },
      { title: 'AI System', href: '/ai', icon: <span className="w-5 h-5 flex items-center justify-center text-[#A87352]"><FaBrain size={18} /></span> },
    ],
  },
  {
    heading: 'Quality assurance',
    items: [
      { title: 'QA Process', href: '/qa', icon: <span className="w-5 h-5 flex items-center justify-center text-[#621616]"><RiVerifiedBadgeFill size={18} /></span> },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname() || '/'
  const { collapsed, toggle } = useSidebar()

  const containerWidth = collapsed ? 'w-20 min-w-[5rem]' : 'w-72 min-w-[18rem]'
  const logoSize = collapsed ? 28 : 40
  const showLabels = !collapsed

  return (
    <aside className={`${containerWidth} transition-all duration-200 ease-in-out bg-white border-r border-gray-200 h-screen sticky top-0 flex flex-col`} aria-expanded={!collapsed}>
      <div className="p-3 flex-0">
        <div className="flex items-center gap-2">
          {/* Logo area */}
          <div className={`rounded-lg flex items-center justify-center overflow-hidden transition-all duration-200 ${collapsed ? 'w-9 h-9' : 'w-10 h-10'}`}>
            <Image src="/images/myhaki-red-logo.png" alt="MyHaki" width={logoSize} height={logoSize} className="object-contain" />
          </div>

          {/* Title (hidden when collapsed) */}
          <div className={`${showLabels ? 'block' : 'hidden'} flex-1`}>
            <h1 className="text-lg font-semibold text-gray-900">MyHaki Docs</h1>
            <p className="text-sm text-gray-500">Technical Documentation</p>
          </div>

          {/* Controls: notifications + collapse toggle */}
          <div className="ml-auto flex items-center gap-1">
            <button aria-label="notifications" className={`p-1 rounded-md hover:bg-gray-50 ${collapsed ? 'hidden' : 'inline-flex'}`}>
              <IoNotifications size={18} />
            </button>

            <button
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={toggle}
              className="p-1 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#A87352]/30"
              title={collapsed ? 'Expand' : 'Collapse'}
            >
              {collapsed ? <IoChevronForwardOutline size={18} /> : <IoChevronBackOutline size={18} />}
            </button>
          </div>
        </div>

        {/* Search (visible only when sidebar is expanded) */}
        {!collapsed && (
          <div className="mt-3">
            <label htmlFor="doc-search" className="sr-only">Search documentation</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <FaSearch size={16} />
              </div>

              {/* This input navigates to /search?q= on Enter to search page content */}
              <input
                id="doc-search"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const target = e.target as HTMLInputElement
                    const q = target.value.trim()
                    if (q) {
                      window.location.href = `/search?q=${encodeURIComponent(q)}`
                    }
                  }
                }}
                className="w-full pl-10 pr-12 py-2 text-sm border border-gray-200 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#ffecec]"
                placeholder="Search documentation..."
                aria-label="Search documentation"
              />

              <div className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-gray-400">
                <kbd className="font-sans bg-white border rounded px-1.5 py-0.5">⌘</kbd>
                <span className="mx-1">K</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="mt-4 flex-1 overflow-auto" aria-label="Sidebar">
        <div className="px-2">
          {sections.map((section) => (
            <div key={section.heading} className="mb-5">
              <h2 className={`px-1 text-xs font-semibold text-gray-500 tracking-wide ${showLabels ? 'block' : 'hidden'}`}>
                {section.heading.toUpperCase()}
              </h2>

              <ul className="mt-2 space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
                  const baseLinkClasses = 'group flex items-center gap-3 px-2 py-2 rounded-md transition-colors focus:outline-none'
                  const rowHighlight = isActive ? 'bg-[#A87352]/10' : 'hover:bg-[#A87352]/10'
                  const textColor = isActive ? 'text-gray-900' : 'text-gray-700'
                  const iconWrapperClass = 'w-8 h-8 flex items-center justify-center rounded-md bg-transparent'

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`${baseLinkClasses} ${rowHighlight} ${textColor} ${showLabels ? 'px-2 py-2' : 'px-1 py-2 justify-center'}`}
                        aria-current={isActive ? 'page' : undefined}
                        title={collapsed ? item.title : undefined}
                      >
                        <span className={iconWrapperClass}>{item.icon}</span>
                        <span className={`truncate ${showLabels ? 'block' : 'hidden'}`}>{item.title}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <div className="p-3 flex-0">
        <div className={`${showLabels ? 'text-xs text-gray-500' : 'hidden'}`}>v1.0.0</div>
      </div>
    </aside>
  )
}