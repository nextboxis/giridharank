import { useEffect, useState } from 'react'

function formatIstClock() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '--:--'
  }
}

export function TelemetryBar({ onOpenCommand }: { onOpenCommand: () => void }) {
  const [clock, setClock] = useState(formatIstClock)

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatIstClock()), 30_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="border-b border-line bg-bg font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
      <div className="mx-auto flex h-8 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2">
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <span className="truncate text-chrome/85">AVAILABLE // RED TEAM · APPSEC · RUST</span>
        </div>

        <span className="hidden text-faint md:inline">
          GIRIDHARAN.K <span className="text-line-strong">//</span> OPERATOR GK-01{' '}
          <span className="text-line-strong">//</span> ERODE, IN
        </span>

        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden sm:inline">
            LOCAL {clock} IST <span className="text-line-strong">//</span>{' '}
            <span className="text-chrome">SEC.OK</span>
          </span>
          <button
            type="button"
            onClick={onOpenCommand}
            className="border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-chrome transition hover:border-accent hover:text-ink"
          >
            CTRL+K
          </button>
        </div>
      </div>
    </div>
  )
}
