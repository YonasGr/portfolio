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

  return (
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
  );
}

