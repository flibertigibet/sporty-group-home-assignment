import { useEffect, useState } from 'react'
import type { Season, SeasonsResponse } from '../types'

const BADGES_URL =
  'https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php'

function firstSeason(seasons: Season[]): Season | null {
  if (seasons.length === 0) {
    return null
  }
  const { strSeason, strBadge } = seasons[0]
  return {
    strSeason,
    strBadge: strBadge || null,
  }
}

export function useFetchBadges(leagueId: string | null) {
  const [badges, setBadges] = useState<Record<string, Season>>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const season = leagueId ? (badges[leagueId] ?? null) : null

  useEffect(() => {
    if (!leagueId || badges[leagueId]) return

    const id = leagueId
    const controller = new AbortController()

    async function fetchBadge() {
      setLoading(true)
      setError(null)

      try {
        const url = `${BADGES_URL}?badge=1&id=${id}`
        const response = await fetch(url, { signal: controller.signal })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = (await response.json()) as SeasonsResponse
        const first = firstSeason(data.seasons)

        if (!first) {
          throw new Error('No season found for this league')
        }

        setBadges((prev) => ({ ...prev, [id]: first }))
      } catch (err) {
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : 'Failed to fetch badge')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchBadge()

    return () => controller.abort()
  }, [leagueId, badges])

  return { season, loading, error }
}
