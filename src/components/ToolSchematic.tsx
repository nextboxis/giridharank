/** Minimalist monochrome + crimson hardware schematic thumbnail with hover animations. */
export function ToolSchematic({ id }: { id: string }) {
  const wrap =
    'relative h-14 w-24 shrink-0 overflow-hidden border border-line bg-bg transition-colors group-hover:border-accent/65'

  switch (id) {
    case 'nexshield':
      // Concentric PortBitmap radar rings + rotating crimson sweep on hover
      return (
        <div className={wrap} aria-hidden="true">
          <svg viewBox="0 0 96 56" className="h-full w-full">
            <circle cx="48" cy="28" r="22" fill="none" stroke="#2e2c2b" strokeWidth="1" />
            <circle cx="48" cy="28" r="14" fill="none" stroke="#52504e" strokeWidth="1" />
            <circle cx="48" cy="28" r="6" fill="none" stroke="#d41514" strokeWidth="1.2" />
            <line x1="20" y1="28" x2="76" y2="28" stroke="#222121" strokeWidth="1" />
            <line x1="48" y1="4" x2="48" y2="52" stroke="#222121" strokeWidth="1" />
            <g className="schematic-radar">
              <line x1="48" y1="28" x2="64" y2="14" stroke="#d41514" strokeWidth="1.3" />
              <circle cx="64" cy="14" r="2.2" fill="#d41514" />
            </g>
          </svg>
        </div>
      )

    case 'matazero':
      // Forensic JPEG/EXIF block entropy matrix with crimson pulse on anomaly blocks
      return (
        <div className={wrap} aria-hidden="true">
          <svg viewBox="0 0 96 56" className="h-full w-full">
            {[0, 1, 2, 3, 4, 5].map((c) =>
              [0, 1, 2].map((r) => {
                const hot = (c === 2 && r === 1) || (c === 4 && r === 0)
                const mid = (c + r) % 2 === 0
                return (
                  <rect
                    key={`${c}-${r}`}
                    x={10 + c * 13}
                    y={9 + r * 14}
                    width="9"
                    height="9"
                    className={hot ? 'schematic-pulse' : undefined}
                    fill={hot ? '#d41514' : mid ? '#2e2c2b' : 'none'}
                    stroke={hot ? '#d41514' : '#444240'}
                    strokeWidth="0.9"
                  />
                )
              }),
            )}
          </svg>
        </div>
      )

    case 'dns-sinkhole':
      // Live Shannon entropy packet waveform + animated trace on hover
      return (
        <div className={wrap} aria-hidden="true">
          <svg viewBox="0 0 96 56" className="h-full w-full">
            <line x1="6" y1="19" x2="90" y2="19" stroke="#d41514" strokeWidth="0.9" strokeDasharray="3 3" />
            <polyline
              className="schematic-wave"
              fill="none"
              stroke="#cdcbca"
              strokeWidth="1.25"
              points="6,40 16,38 24,28 32,42 40,14 48,36 56,11 64,41 72,30 80,38 90,34"
            />
            <circle cx="40" cy="14" r="2.2" fill="#d41514" className="schematic-pulse" />
            <circle cx="56" cy="11" r="2.2" fill="#d41514" className="schematic-pulse" />
          </svg>
        </div>
      )

    case 'zeno-mcp':
      // Central Rust intent router node branching to sandboxed tool nodes
      return (
        <div className={wrap} aria-hidden="true">
          <svg viewBox="0 0 96 56" className="h-full w-full">
            <line x1="48" y1="28" x2="18" y2="14" stroke="#444240" strokeWidth="1" />
            <line x1="48" y1="28" x2="18" y2="42" stroke="#444240" strokeWidth="1" />
            <line x1="48" y1="28" x2="78" y2="14" stroke="#d41514" strokeWidth="1.2" className="schematic-wave" />
            <line x1="48" y1="28" x2="78" y2="42" stroke="#444240" strokeWidth="1" />
            <rect x="42" y="22" width="12" height="12" fill="#161616" stroke="#d41514" strokeWidth="1.2" />
            <rect x="13" y="10" width="8" height="8" fill="#161616" stroke="#666360" strokeWidth="1" />
            <rect x="13" y="38" width="8" height="8" fill="#161616" stroke="#666360" strokeWidth="1" />
            <rect x="75" y="10" width="8" height="8" fill="#d41514" className="schematic-pulse" />
            <rect x="75" y="38" width="8" height="8" fill="#161616" stroke="#666360" strokeWidth="1" />
          </svg>
        </div>
      )

    case 'library-skill-agents':
      // Prefix-Trie / DAG branching hierarchy with live node pulse
      return (
        <div className={wrap} aria-hidden="true">
          <svg viewBox="0 0 96 56" className="h-full w-full">
            <path
              className="schematic-wave"
              d="M16 28 H36 M36 14 V42 M36 14 H58 M36 28 H58 M36 42 H58 M58 14 L78 14 M58 28 L78 22 M58 42 L78 42"
              fill="none"
              stroke="#52504e"
              strokeWidth="1"
            />
            <rect x="12" y="24" width="7" height="7" fill="#d41514" />
            <circle cx="58" cy="14" r="2.5" fill="#cdcbca" />
            <circle cx="58" cy="28" r="2.5" fill="#d41514" className="schematic-pulse" />
            <circle cx="58" cy="42" r="2.5" fill="#cdcbca" />
            <rect x="76" y="11" width="6" height="6" fill="#2e2c2b" stroke="#666360" />
            <rect x="76" y="19" width="6" height="6" fill="#d41514" className="schematic-pulse" />
            <rect x="76" y="39" width="6" height="6" fill="#2e2c2b" stroke="#666360" />
          </svg>
        </div>
      )

    case 'pishentry':
      // TLS reticle + phishing portal intercept crosshair
      return (
        <div className={wrap} aria-hidden="true">
          <svg viewBox="0 0 96 56" className="h-full w-full">
            <rect x="20" y="10" width="56" height="36" fill="none" stroke="#3a3836" strokeWidth="1" />
            <line x1="20" y1="18" x2="76" y2="18" stroke="#3a3836" strokeWidth="1" />
            <line x1="34" y1="30" x2="62" y2="30" stroke="#666360" strokeWidth="1.2" />
            <line x1="34" y1="36" x2="54" y2="36" stroke="#444240" strokeWidth="1.2" />
            <path d="M48 6 V14 M48 42 V50 M12 28 H24 M72 28 H84" stroke="#d41514" strokeWidth="1.2" className="schematic-pulse" />
          </svg>
        </div>
      )

    case 'xping':
      // Linux PrivEsc & CIS auditing bars with terminal cursor pulse
      return (
        <div className={wrap} aria-hidden="true">
          <svg viewBox="0 0 96 56" className="h-full w-full">
            <rect x="12" y="12" width="46" height="5" fill="#3a3836" />
            <rect x="12" y="22" width="68" height="5" fill="#d41514" />
            <rect x="12" y="32" width="54" height="5" fill="#666360" />
            <rect x="12" y="42" width="32" height="5" fill="#3a3836" />
            <rect x="82" y="22" width="4" height="5" fill="#f2f0ec" className="schematic-pulse" />
          </svg>
        </div>
      )

    default:
      // Modular Red Team / BlackArch provisioning lattice
      return (
        <div className={wrap} aria-hidden="true">
          <svg viewBox="0 0 96 56" className="h-full w-full">
            <path
              className="schematic-wave"
              d="M10 18 L24 10 L38 18 L52 10 L66 18 L86 10 M10 34 L24 26 L38 34 L52 26 L66 34 L86 26 M10 48 L24 40 L38 48 L52 40 L66 48 L86 40"
              fill="none"
              stroke="#4a4846"
              strokeWidth="1.1"
            />
            <circle cx="52" cy="26" r="2.5" fill="#d41514" className="schematic-pulse" />
            <circle cx="24" cy="40" r="2" fill="#cdcbca" />
          </svg>
        </div>
      )
  }
}
