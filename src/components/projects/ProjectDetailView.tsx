'use client';

import { useState, ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Globe, X } from 'lucide-react';
import type { ProjectData } from '@/lib/content/schemas';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { ProjectPreviewPlate } from '@/components/blocks/ProjectPreviewPlate';
import { cn } from '@/lib/utils';
import { usePageScrollLock } from '@/hooks/usePageScrollLock';

interface ProjectDetailViewProps {
  project: ProjectData;
  isModal?: boolean;
  onClose?: () => void;
}

export function ProjectDetailView({ project, isModal = false, onClose }: ProjectDetailViewProps) {
  const tabs = ['OVERVIEW', ...(project.hasVideo && project.videoUrl ? ['VIDEO'] : []), ...(project.screenshots.length > 0 ? [`SCREENSHOTS (${project.screenshots.length})`] : [])];
  const [activeTab, setActiveTab] = useState(tabs[0]);

  usePageScrollLock(isModal);

  const content = (
    <div className={cn('rounded-3xl bg-[#111111] text-white border border-white/10 shadow-2xl overflow-hidden', isModal && 'flex max-h-[calc(100dvh-1.5rem)] flex-col')}>
      {/* Header */}
      <div className={cn('px-6 sm:px-8 pt-6 sm:pt-8 pb-4 border-b border-white/10 space-y-5', isModal && 'shrink-0')}>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-white/45">
              <span>{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
              {project.platforms.length > 0 && (
                <>
                  <span>·</span>
                  <span>{project.platforms.join(' / ')}</span>
                </>
              )}
            </div>
            <ViewTransition name={`project-title-${project.slug}`}>
              <h1 className="font-display font-black italic uppercase text-2xl sm:text-4xl tracking-tight text-white">
                {project.title}
              </h1>
            </ViewTransition>
            <p className="text-xs sm:text-sm text-white/60 uppercase tracking-wider">
              {project.subtitle}
            </p>
          </div>

          {isModal && onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              className="rounded-full p-2.5 bg-white/8 hover:bg-white/15 text-white/75 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white/80 hover:bg-white/10 shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Projects</span>
            </Link>
          )}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-6 -mb-4">
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'pb-3 text-[11px] font-bold uppercase tracking-[0.18em] border-b-2 transition-colors cursor-pointer',
                  active
                    ? 'border-white text-white'
                    : 'border-transparent text-white/45 hover:text-white/75'
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div
        data-lenis-prevent={isModal || undefined}
        className={cn(
          'p-6 sm:p-8 space-y-8 overflow-y-auto',
          isModal ? 'min-h-0 flex-1 overscroll-contain' : 'max-h-[75vh]'
        )}
      >
        {activeTab === 'OVERVIEW' && (
          <>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">{project.overview}</p>

            {/* Metrics */}
            {project.metrics.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-1"
                  >
                    <p className="font-display font-black text-2xl text-white">{metric.value}</p>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-white/45">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Key Features */}
            {project.keyFeatures.length > 0 && (
              <div className="space-y-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/45">
                  KEY FEATURES
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.keyFeatures.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-2.5 rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-xs sm:text-sm text-white/80 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Core Stack & Links */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-2 border-t border-white/10">
              <div className="sm:col-span-8 space-y-2.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/45">
                  CORE STACK
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-4 space-y-2.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/45">
                  LINKS
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#111111] hover:bg-white/90"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Live</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10"
                    >
                      <BrandIcon id="github" className="w-3.5 h-3.5" />
                      <span>Code</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Architecture & Roadmap */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/45">
                  ARCHITECTURE
                </p>
                <p className="text-xs sm:text-sm font-mono text-white/80 mt-1">
                  {project.architecture}
                </p>
              </div>
              {project.roadmap.length > 0 && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/45">
                    ROADMAP
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-white/65">
                    {project.roadmap.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'VIDEO' && project.videoUrl && (
          <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-black">
            <video src={project.videoUrl} controls className="w-full h-full object-contain" />
          </div>
        )}

        {activeTab.startsWith('SCREENSHOTS') && (
          <div className="space-y-4">
            {project.screenshots.length > 0 ? (
              project.screenshots.map((src, idx) => (
                <div
                  key={src}
                  className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a]"
                >
                  <Image
                    src={src}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    fill
                    sizes="(min-width: 1024px) 840px, 100vw"
                    className="object-contain"
                  />
                </div>
              ))
            ) : (
              <div className="h-64 rounded-2xl overflow-hidden border border-white/10">
                <ProjectPreviewPlate project={project} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        data-lenis-prevent
        className="fixed inset-0 z-[260] flex items-center justify-center overflow-y-auto overscroll-contain bg-black/70 backdrop-blur-sm p-3 sm:p-6"
        onClick={onClose}
      >
        <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 md:px-12 pt-28 pb-20">
      <div className="max-w-4xl mx-auto">{content}</div>
    </div>
  );
}

