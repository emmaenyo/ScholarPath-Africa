// components/ui/WhatsNewToast.jsx
// Shows what was REALLY added in the last 14 days (from /api/new-opportunities).
// Shows nothing when there is nothing new, and only once per session per update.
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function WhatsNewToast() {
  const [data, setData] = useState(null)
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    let cancelled = false
    let timer
    fetch('/api/new-opportunities')
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (cancelled || !d || !d.count) return
        let seen = false
        try { seen = !!sessionStorage.getItem(`whats_new_${d.latest}_${d.count}`) } catch (e) {}
        if (seen) return
        setData(d)
        timer = setTimeout(() => setVisible(true), 2500)
      })
      .catch(() => {})
    return () => { cancelled = true; clearTimeout(timer) }
  }, [])

  function dismiss() {
    try { sessionStorage.setItem(`whats_new_${data.latest}_${data.count}`, '1') } catch (e) {}
    setDismissed(true)
    setTimeout(() => setVisible(false), 300)
  }

  if (!visible || !data) return null

  return (
    <div className={`fixed bottom-5 right-5 z-50 max-w-sm w-full transition-all duration-300 ${dismissed ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="bg-green-600 px-4 py-3 flex items-center justify-between">
          <span className="text-white text-sm font-semibold">Recently added</span>
          <button onClick={dismiss} className="text-green-200 hover:text-white text-lg leading-none" aria-label="Dismiss">Ã—</button>
        </div>
        <div className="p-4">
          <p className="font-bold text-gray-900 text-sm mb-1">
            {data.count} new {data.count === 1 ? 'opportunity' : 'opportunities'} in the last 2 weeks
          </p>
          <ul className="space-y-1 mb-4 mt-2">
            {data.items.map(i => (
              <li key={i.slug} className="text-xs">
                <Link href={`/scholarships/${i.slug}`} onClick={dismiss} className="text-gray-700 hover:text-green-700 underline-offset-2 hover:underline">
                  {i.title}
                </Link>
              </li>
            ))}
            {data.count > data.items.length && <li className="text-xs text-gray-400">â€¦and {data.count - data.items.length} more</li>}
          </ul>
          <Link href="/scholarships" onClick={dismiss} className="block w-full text-center bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors">
            Browse all opportunities â†’
          </Link>
        </div>
      </div>
    </div>
  )
}