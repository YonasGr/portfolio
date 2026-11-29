import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCustomPageBySlug, getCustomPages } from '@/lib/content/loader';
import { CustomBlockRenderer } from '@/components/blocks/CustomBlockRenderer';

export async function generateStaticParams() {
  const pages = await getCustomPages();
  return pages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getCustomPageBySlug(slug);
  if (!page) return { title: 'Page Not Found' };
  return {
    title: `${page.headlineLine1} ${page.headlineLine2}`,
    description: page.subtitle,
  };
}

export default async function CustomDynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getCustomPageBySlug(slug);
  if (!page) notFound();

  return (
    <div className="pt-28 pb-16">
      <div className="px-4 sm:px-6 md:px-12 pb-14">
        <div className="max-w-7xl mx-auto space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--theme-ink)]/55">
            {page.eyebrow}
          </p>
          <h1 className="font-display font-black uppercase text-4xl sm:text-6xl leading-[0.9] tracking-[-0.04em]">
            <span className="block">{page.headlineLine1}</span>
            <span className="block italic text-[var(--theme-ink)]/35">{page.headlineLine2}</span>
          </h1>
          <p className="text-sm sm:text-base text-[var(--theme-ink)]/70 max-w-2xl leading-relaxed">
            {page.subtitle}
          </p>
        </div>
      </div>

      {page.sections.map((section) => (
        <CustomBlockRenderer key={section.id} section={section} />
      ))}
    </div>
  );
}

