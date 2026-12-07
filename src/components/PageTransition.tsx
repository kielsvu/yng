'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

export default function PageTransition() {
  const router = useRouter()
  const pathname = usePathname()
  const [loading, setLoading] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return

      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a')
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return

      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin || !/^\/(ykiel|yjhn|ysam)$/.test(url.pathname)) return
      if (url.pathname === window.location.pathname) return

      event.preventDefault()
      setLeaving(false)
      setLoading(true)
      router.push(url.pathname)
    }

    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [router])

  useEffect(() => {
    if (!loading) return

    setLeaving(false)
    const fade = window.setTimeout(() => setLeaving(true), 25)
    const finish = window.setTimeout(() => setLoading(false), 190)

    return () => {
      window.clearTimeout(fade)
      window.clearTimeout(finish)
    }
  }, [pathname])

  if (!loading) return null

  return (
    <div
      className={`route-loading${leaving ? ' is-leaving' : ''}`}
      aria-live="polite"
      aria-label="Loading profile"
    >
      <div className="route-loading-brand">YNG<span>.</span></div>
      <div className="route-skeleton" aria-hidden="true">
        <div className="skeleton-line" />
        <div className="skeleton-line skeleton-title" />
        <div className="skeleton-card" />
        <div className="skeleton-caption" />
      </div>
    </div>
  )
}
