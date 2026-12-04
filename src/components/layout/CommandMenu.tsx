'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Copy, FileText, FolderKanban, Globe, Moon, Search, X } from 'lucide-react';
import { usePageScrollLock } from '@/hooks/usePageScrollLock';

export interface CommandEntry {
  id: string;
  group: 'Navigation' | 'Projects' | 'Writing' | 'Pages' | 'Actions';
  label: string;
  subtitle?: string;
  href?: string;
  copyValue?: string;
  themeAction?: 'toggle' | 'light' | 'dark' | 'system';
}

interface CommandMenuProps {
  enabled: boolean;
  placeholder: string;
  entries: CommandEntry[];
}

export function CommandMenu({ enabled, placeholder, entries }: CommandMenuProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);
  const router = useRouter();

  usePageScrollLock(enabled && open);

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('portfolio:open-command-menu', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('portfolio:open-command-menu', onCustomOpen);
    };
  }, [enabled]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q))
    );
  }, [entries, query]);

  if (!enabled || !open) return null;

  async function selectEntry(entry: CommandEntry) {
    if (entry.themeAction) {
      window.dispatchEvent(new CustomEvent('portfolio:set-theme', { detail: entry.themeAction }));
      setOpen(false);
      setQuery('');
      return;
    }

    if (entry.copyValue) {
      try {
        await navigator.clipboard.writeText(entry.copyValue);
        setCopiedMsg(`Copied ${entry.copyValue}`);
        setTimeout(() => {
          setCopiedMsg(null);
          setOpen(false);
          setQuery('');
        }, 700);
      } catch {
        setOpen(false);
      }
      return;
    }

    if (entry.href) {
      setOpen(false);
      setQuery('');
      if (entry.href.startsWith('http') || entry.href.startsWith('mailto:') || entry.href.endsWith('.pdf')) {
        window.open(entry.href, '_blank', 'noopener,noreferrer');
      } else {
        router.push(entry.href);
      }
    }
  }

  function renderIcon(entry: CommandEntry) {
    if (entry.themeAction) return <Moon className="w-4 h-4 text-white/60" />;
    if (entry.group === 'Projects') return <FolderKanban className="w-4 h-4 text-white/60" />;
    if (entry.group === 'Writing') return <FileText className="w-4 h-4 text-white/60" />;
    if (entry.group === 'Actions') return <Copy className="w-4 h-4 text-white/60" />;
    return <Globe className="w-4 h-4 text-white/60" />;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command menu"
      data-lenis-prevent
      className="fixed inset-0 z-[300] flex items-start justify-center overflow-y-auto overscroll-contain bg-black/55 backdrop-blur-sm px-4 pt-20 pb-4 sm:pt-28"
      onClick={() => setOpen(false)}
    >
      <div
        className="flex w-full max-w-xl max-h-[calc(100dvh-6rem)] flex-col rounded-2xl border border-white/10 bg-[#141412] text-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-white/50 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close command menu"
            className="rounded-md p-1 text-white/50 hover:bg-white/10 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div data-lenis-prevent className="min-h-0 max-h-80 flex-1 overflow-y-auto overscroll-contain p-2 space-y-1">
          {copiedMsg && (
            <div className="px-3 py-2 text-xs font-mono text-emerald-400">{copiedMsg}</div>
          )}
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-white/50">
              No matching routes, projects, or notes found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectEntry(item)}
                className="w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-white/[0.07] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {renderIcon(item)}
                  <div className="min-w-0">
                    <div className="text-xs font-bold tracking-wide truncate">{item.label}</div>
                    {item.subtitle && (
                      <div className="text-[11px] text-white/50 truncate">{item.subtitle}</div>
                    )}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 shrink-0 text-[10px] font-mono uppercase tracking-widest text-white/40">
                  {item.group}
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
