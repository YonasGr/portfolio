import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCustomPageBySlug, getCustomPages } from '@/lib/content/loader';
import { CustomBlockRenderer } from '@/components/blocks/CustomBlockRenderer';
import { PageHeader, PageSubtitle } from '@/components/layout/PageHeader';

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
        <div className="max-w-7xl mx-auto">
          <PageHeader eyebrow={page.eyebrow} line1={page.headlineLine1} line2={page.headlineLine2}>
            <PageSubtitle>{page.subtitle}</PageSubtitle>
          </PageHeader>
        </div>
      </div>

      {page.sections.map((section) => (
        <CustomBlockRenderer key={section.id} section={section} />
      ))}
    </div>
  );
}

