// pages/api/new-opportunities.js â€” real additions from the last 14 days (open ones only)
import { getDb } from '../../lib/db'

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600')
  try {
    const db = getDb()
    const r = await db.execute({
      sql: `SELECT title, slug, deadline, created_at FROM scholarships
            WHERE is_active = 1 AND is_approved = 1 AND created_at >= datetime('now', '-14 days')
            ORDER BY created_at DESC LIMIT 60`,
      args: [],
    })
    const now = new Date()
    const open = r.rows.filter(x => {
      const t = String(x.deadline || '')
      const d = new Date(t)
      return !(/\d{4}/.test(t) && !isNaN(d) && d < now) // hide ones that have already closed
    })
    res.status(200).json({
      count: open.length,
      latest: open.length ? String(open[0].created_at).slice(0, 10) : null,
      items: open.slice(0, 4).map(x => ({ title: String(x.title), slug: String(x.slug) })),
    })
  } catch (e) {
    res.status(200).json({ count: 0, items: [] })
  }
}