import type {
  ContactData,
  ExperienceData,
  HomeBlock,
  NowData,
  ProjectData,
  ServicesData,
  SiteConfig,
  WritingData,
} from '@/lib/content/schemas';
import { HeroBlock } from '@/components/blocks/HeroBlock';
import { FoundationsBlock } from '@/components/blocks/FoundationsBlock';
import { ServicesBlock } from '@/components/blocks/ServicesBlock';
import { ExperienceBlock } from '@/components/blocks/ExperienceBlock';
import { ProjectsBlock } from '@/components/blocks/ProjectsBlock';
import { PersonalPulseBlock } from '@/components/blocks/PersonalPulseBlock';
import { ContactBlock } from '@/components/blocks/ContactBlock';
import { CustomBlockRenderer } from '@/components/blocks/CustomBlockRenderer';

interface BlockRendererProps {
  blocks: HomeBlock[];
  site: SiteConfig;
  services: ServicesData;
  experience: ExperienceData;
  projects: ProjectData[];
  writing: WritingData[];
  now: NowData;
  contact: ContactData;
}

export function BlockRenderer({
  blocks,
  site,
  services,
  experience,
  projects,
  writing,
  now,
  contact,
}: BlockRendererProps) {
  return (
    <>
      {blocks.map((block) => {
        if (!block.visible) return null;

        switch (block.type) {
          case 'hero':
            return <HeroBlock key={block.id} block={block} />;
          case 'foundations':
            return <FoundationsBlock key={block.id} block={block} />;
          case 'services':
            return <ServicesBlock key={block.id} id={block.id} services={services} />;
          case 'experience':
            return <ExperienceBlock key={block.id} id={block.id} experience={experience} />;
          case 'projects': {
            const items = block.showAll ? projects : projects.filter((p) => p.featured);
            return (
              <ProjectsBlock
                key={block.id}
                id={block.id}
                eyebrow={block.eyebrow}
                headlineLine1={block.headlineLine1}
                headlineLine2={block.headlineLine2}
                subtitle={block.subtitle}
                projects={items}
              />
            );
          }
          case 'personal-pulse':
            return (
              <PersonalPulseBlock
                key={block.id}
                id={block.id}
                eyebrow={block.eyebrow}
                headlineLine1={block.headlineLine1}
                headlineLine2={block.headlineLine2}
                posts={writing.slice(0, block.maxWritingItems)}
                now={now}
              />
            );
          case 'contact':
            return (
              <ContactBlock
                key={block.id}
                id={block.id}
                eyebrow={block.eyebrow}
                headlineLine1={block.headlineLine1}
                headlineLine2={block.headlineLine2}
                subtitle={block.subtitle}
                site={site}
                contact={contact}
              />
            );
          case 'custom-bento':
          case 'custom-list':
          case 'custom-prose':
            return <CustomBlockRenderer key={block.id} section={block} />;
        }
      })}
    </>
  );
}

