const domains = [
  'RED TEAMING',
  'ACTIVE DIRECTORY EXPLOITATION',
  'OWASP API TOP 10',
  'RUST SECURITY TOOLING',
  'MCP AGENT HARNESS',
  'DNS SINKHOLING',
  'LINUX PRIVESC',
  'DIGITAL FORENSICS',
  'THREAT INTELLIGENCE',
  'CIS HARDENING',
]

export function DomainTicker() {
  const row = [...domains, ...domains]

  return (
    <div
      aria-label="Core security and engineering specializations"
      className="overflow-hidden border-y border-line bg-bg py-3.5"
    >
      <div className="marquee-track items-center gap-7 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        {row.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex shrink-0 items-center gap-7">
            <span className="transition-colors hover:text-ink">{item}</span>
            <span className="text-[9px] text-accent" aria-hidden="true">
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
