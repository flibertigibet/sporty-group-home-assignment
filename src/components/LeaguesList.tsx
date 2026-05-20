import type { League, Season } from '../types'

interface LeagueCardProps {
  league: League
  isExpanded: boolean
  onToggle: (leagueId: string) => void
  season: Season | null
  badgeLoading: boolean
  badgeError: string | null
}

function LeagueCard({
  league,
  isExpanded,
  onToggle,
  season,
  badgeLoading,
  badgeError,
}: LeagueCardProps) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onToggle(league.idLeague)}
        className="flex w-full items-baseline justify-between gap-4 px-4 py-3 text-left hover:bg-gray-5"
        aria-expanded={isExpanded}
      >
        <span className="font-medium">{league.strLeague}</span>
        <span className="text-sm text-gray-500">
          {league.strSport}
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-gray-100 bg-gray-50 px-4 py-3">
            {badgeLoading && (
              <div
                className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-indigo-600"
                role="status"
                aria-label="Loading badge"
              />
            )}
            {badgeError && <p className="text-sm text-red-600">{badgeError}</p>}
            {season && (
              <div className="flex items-center gap-4">
                <img
                  src={season.strBadge}
                  alt={`${league.strLeague} badge`}
                  className="h-16 w-16 object-contain"
                />
                <p className="text-sm text-gray-600">
                  Season: {season.strSeason}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

interface LeaguesListProps {
  leagues: League[]
  expandedLeagueId: string | null
  onLeagueToggle: (leagueId: string) => void
  badgeSeason: Season | null
  badgeLoading: boolean
  badgeError: string | null
}

export function LeaguesList({
  leagues,
  expandedLeagueId,
  onLeagueToggle,
  badgeSeason,
  badgeLoading,
  badgeError,
}: LeaguesListProps) {
  if (leagues.length === 0) {
    return <p className="text-gray-600 dark:text-gray-400">No results</p>
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-gray-700 dark:border-gray-700">
      {leagues.map((league) => {
        const isExpanded = expandedLeagueId === league.idLeague

        return (
          <LeagueCard
            key={league.idLeague}
            league={league}
            isExpanded={isExpanded}
            onToggle={onLeagueToggle}
            season={isExpanded ? badgeSeason : null}
            badgeLoading={isExpanded && badgeLoading}
            badgeError={isExpanded ? badgeError : null}
          />
        )
      })}
    </ul>
  )
}
