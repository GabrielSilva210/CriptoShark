import Sparkline from '../charts/Sparkline'
import { formatPercent } from '../../utils/format'

function StatCard({ label, value, change, icon, sparkline, color, loading }) {
  const hasChange = change !== undefined && change !== null
  const positive = change >= 0

  return (
    <div className="flex min-w-0 items-center gap-5 max-lg:gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-6 max-lg:px-4 max-lg:py-4">
      <div className="flex-shrink-0 text-blue-400">{icon}</div>

      <div className="min-w-0 flex-1 max-lg:min-w-0 max-lg:break-words">
        <p className="text-base text-slate-400">{label}</p>

        {loading ? (
          <div className="mt-2 h-8 w-36 animate-pulse rounded bg-white/10" />
        ) : (
          <>
            <p className="mt-1 whitespace-nowrap max-lg:whitespace-normal max-lg:break-words text-2xl max-lg:text-lg font-bold text-white">
              {value}
            </p>

            {hasChange && (
              <p
                className={`mt-1.5 text-sm font-semibold ${positive ? 'text-emerald-400' : 'text-red-400'
                  }`}
              >
                {positive ? '▲' : '▼'} {formatPercent(change)}
              </p>
            )}
          </>
        )}
      </div>

      {!loading && sparkline && (
        <Sparkline
          data={sparkline}
          color={color}
          className="h-16 w-32 flex-shrink-0 max-lg:w-16"
        />
      )}
    </div>
  )
}

export default StatCard
