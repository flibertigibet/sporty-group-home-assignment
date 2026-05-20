import { useEffect, useState } from 'react'
import type { League, LeaguesResponse } from '../types'

const LEAGUES_URL =
  'https://www.thesportsdb.com/api/v1/json/3/all_leagues.php'

export function useFetchLeagues() {
  const [leagues, setLeagues] = useState<League[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (leagues !== null) return

    const controller = new AbortController()

    async function fetchLeagues() {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(LEAGUES_URL, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = (await response.json()) as LeaguesResponse
        setLeagues(data.leagues)
      } catch (err) {
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : 'Failed to fetch leagues')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchLeagues()

    return () => controller.abort()
  }, [leagues])

  return { leagues, loading, error }
}
