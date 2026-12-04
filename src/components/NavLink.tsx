'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

interface NavLinkProps {
  to: string
  end?: boolean
  className?:
    | string
    | ((props: { isActive: boolean }) => string | undefined)
  children: ReactNode
}

/**
 * Drop-in replacement for react-router-dom's <NavLink> built on next/link.
 * `isActive` matches react-router semantics: exact match when `end` is set,
 * otherwise the current path equals `to` or starts with `to` + '/'.
 */
export default function NavLink({ to, end, className, children }: NavLinkProps) {
  const pathname = usePathname() ?? ''
  const isActive = end
    ? pathname === to
    : pathname === to || pathname.startsWith(to.endsWith('/') ? to : `${to}/`)
  const cls =
    typeof className === 'function' ? className({ isActive }) : className
  return (
    <Link href={to} className={cls} aria-current={isActive ? 'page' : undefined}>
      {children}
    </Link>
  )
}
