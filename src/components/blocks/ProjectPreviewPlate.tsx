import type { ProjectData } from '@/lib/content/schemas';

export function ProjectPreviewPlate({ project }: { project: ProjectData }) {
  const leadMetrics = project.metrics.slice(0, 2);

  return (
    <div className="relative w-full h-full bg-[#0a0a0a] p-4 flex flex-col justify-between overflow-hidden select-none">
      {/* Subtle architectural grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.18em] text-white/60">
          {project.category}
        </span>
        <span className="text-[10px] font-mono text-white/40">{project.year}</span>
      </div>

      {/* Variant visual centerpiece */}
      <div className="relative z-10 my-auto py-3">
        {project.previewVariant === 'terminal-cli' ? (
          <div className="rounded-xl border border-white/10 bg-black/70 p-3 font-mono text-[10px] text-white/75 space-y-1">
            <div className="text-[var(--theme-accent)]">$ devpulse audit --workspace</div>
            <div className="text-white/45">✓ 0 vulnerable edges · 42ms cold boot</div>
            <div className="text-white/45">✓ Velocity +60% across release pipeline</div>
          </div>
        ) : project.previewVariant === 'distributed-pipeline' ? (
          <div className="flex items-center justify-between gap-2 px-1">
            {['INGEST', 'REDIS STREAM', 'GO WORKER', 'PG AUDIT'].map((node, i) => (
              <div key={node} className="flex items-center gap-1.5 min-w-0">
                <div className="rounded-lg border border-white/15 bg-white/[0.04] px-2 py-1.5 text-[8px] font-mono text-white/75 truncate">
                  {node}
                </div>
                {i < 3 && <span className="text-white/30 text-[10px]">→</span>}
              </div>
            ))}
          </div>
        ) : project.previewVariant === 'webgl-configurator' ? (
          <div className="flex items-center justify-center">
            <svg viewBox="0 0 180 76" className="w-40 h-16 text-white/70" aria-hidden="true">
              <polygon
                points="90,6 146,28 146,56 90,72 34,56 34,28"
                fill="rgba(255,255,255,0.03)"
                stroke="currentColor"
                strokeWidth="1"
              />
              <polyline points="34,28 90,46 146,28" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
              <line x1="90" y1="46" x2="90" y2="72" stroke="currentColor" strokeWidth="1" opacity="0.6" />
              <circle cx="90" cy="46" r="3" fill="#ffffff" />
            </svg>
          </div>
        ) : project.previewVariant === 'token-matrix' ? (
          <div className="grid grid-cols-4 gap-2">
            {['#f5f4f0', '#111111', '#c4f835', '#3b82f6'].map((swatch) => (
              <div key={swatch} className="rounded-lg border border-white/15 p-1.5 bg-black/50 space-y-1">
                <div className="h-4 rounded" style={{ backgroundColor: swatch }} />
                <div className="text-[8px] font-mono text-white/50 truncate">{swatch}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40">
                ARCHITECTURE
              </div>
              <div className="text-[11px] font-semibold text-white/80 line-clamp-1">
                {project.architecture}
              </div>
            </div>
            <span className="w-2 h-2 rounded-[2px] bg-[var(--theme-accent)] shrink-0" />
          </div>
        )}
      </div>

      {leadMetrics.length > 0 && (
        <div className="relative z-10 grid grid-cols-2 gap-2">
          {leadMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5"
            >
              <div className="text-xs font-black text-white">{m.value}</div>
              <div className="text-[9px] font-mono uppercase tracking-wider text-white/45 truncate">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

