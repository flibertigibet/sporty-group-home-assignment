import { useCallback, useMemo, useState } from 'react'
import { ALL_SPORT_TYPE, DropdownFilter } from './components/DropdownFilter'
import { LeaguesList } from './components/LeaguesList'
import { SearchInput } from './components/SearchInput'
import { useFetchBadges } from './hooks/useFetchBadges'
import { useFetchLeagues } from './hooks/useFetchLeagues'

function App() {
  const [searchInput, setSearchInput] = useState<string | null>(null)
  const [selectedSportType, setSelectedSportType] = useState(ALL_SPORT_TYPE)
  const [expandedLeagueId, setExpandedLeagueId] = useState<string | null>(null)
  const { leagues, loading, error } = useFetchLeagues()
  const {
    season: badgeSeason,
    loading: badgeLoading,
    error: badgeError,
  } = useFetchBadges(expandedLeagueId)

  const handleLeagueToggle = useCallback((leagueId: string) => {
    setExpandedLeagueId((current) => (current === leagueId ? null : leagueId))
  }, [])

  const allSportTypes = useMemo(() => {
    if (!leagues) return []
    return [...new Set(leagues.map((league) => league.strSport))]
  }, [leagues])

  const handleSearchChange = useCallback((value: string | null) => {
    setSearchInput(value)
  }, [])

  const filteredLeagues = useMemo(() => {
    if (!leagues) return null

    const normalizedSearch = searchInput?.trim().toLowerCase() ?? null
    const sportFilterActive = selectedSportType !== ALL_SPORT_TYPE

    return leagues.filter((league) => {
      const matchesSport =
        !sportFilterActive || league.strSport === selectedSportType
      const matchesSearch =
        !normalizedSearch ||
        league.strLeague.toLowerCase().includes(normalizedSearch)

      return matchesSport && matchesSearch
    })
  }, [leagues, searchInput, selectedSportType])

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">Sports Leagues</h1>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <SearchInput value={searchInput} onChange={handleSearchChange} />
        </div>
        {allSportTypes.length > 0 && (
          <div className="w-full shrink-0 sm:w-44">
            <DropdownFilter
              options={allSportTypes}
              value={selectedSportType}
              onChange={setSelectedSportType}
            />
          </div>
        )}
      </div>

      {loading && <p className="text-gray-600 dark:text-gray-400">Loading…</p>}
      {error && <p className="text-red-600">{error}</p>}

      {filteredLeagues && (
        <LeaguesList
          leagues={filteredLeagues}
          expandedLeagueId={expandedLeagueId}
          onLeagueToggle={handleLeagueToggle}
          badgeSeason={badgeSeason}
          badgeLoading={badgeLoading}
          badgeError={badgeError}
        />
      )}
    </main>
  )
}

export default App
