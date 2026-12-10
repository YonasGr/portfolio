import {
  getContact,
  getExperience,
  getHomePage,
  getNow,
  getProjects,
  getServices,
  getSiteConfig,
  getWritingList,
} from '@/lib/content/loader';
import { BlockRenderer } from '@/components/blocks/BlockRenderer';
import { ChapterRegistry } from '@/components/providers/ChapterProvider';
import { ChapterRail } from '@/components/layout/ChapterRail';

export default async function HomePage() {
  const [site, home, services, experience, projects, writing, now, contact] = await Promise.all([
    getSiteConfig(),
    getHomePage(),
    getServices(),
    getExperience(),
    getProjects(),
    getWritingList(),
    getNow(),
    getContact(),
  ]);

  const chapters = home.blocks
    .filter((block) => block.visible && block.chapter)
    .map((block) => ({ id: block.id, label: block.chapter as string }));

  return (
    <>
      <ChapterRegistry chapters={chapters} />
      <BlockRenderer
        blocks={home.blocks}
        site={site}
        services={services}
        experience={experience}
        projects={projects}
        writing={writing}
        now={now}
        contact={contact}
      />
      {/* Fixed-position, so it sits last in DOM/tab order: page content comes first for keyboard users. */}
      <ChapterRail />
    </>
  );
}
