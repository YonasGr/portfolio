import { resolveTechIcon } from '@/lib/tech-icons';
import { cn } from '@/lib/utils';

let renderSeq = 0;

function scopeSvgIds(body: string, prefix: string): string {
  const idMatches = [...body.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  if (idMatches.length === 0) return body;

  let scoped = body;
  for (const oldId of idMatches) {
    const newId = `${prefix}-${oldId}`;
    scoped = scoped
      .replaceAll(`id="${oldId}"`, `id="${newId}"`)
      .replaceAll(`href="#${oldId}"`, `href="#${newId}"`)
      .replaceAll(`url(#${oldId})`, `url(#${newId})`);
  }
  return scoped;
}

interface TechIconProps {
  name: string;
  label?: string;
  className?: string;
}

export function TechIcon({ name, label, className = 'w-7 h-7' }: TechIconProps) {
  const resolved = resolveTechIcon(name);

  if (!resolved) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex items-center justify-center rounded-md bg-[var(--theme-btn-bg)] text-[var(--theme-btn-fg)] text-[10px] font-mono font-bold uppercase',
          className
        )}
      >
        {(label ?? name).slice(0, 2)}
      </span>
    );
  }

  const uid = `ti-${++renderSeq}`;
  const scopedBody = scopeSvgIds(resolved.body, uid);

  return (
    <svg
      viewBox={`0 0 ${resolved.width} ${resolved.height}`}
      role="img"
      aria-label={label ?? name}
      className={cn('shrink-0', resolved.invertInDark && 'dark:invert', className)}
      dangerouslySetInnerHTML={{ __html: scopedBody }}
    />
  );
}
