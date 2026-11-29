import { createContentLoaders } from '../src/lib/content/loader';

async function main() {
  const loaders = createContentLoaders();

  const [site, theme, home, services, experience, about, contact, now, experiments, projects, writing, customPages] =
    await Promise.all([
      loaders.getSiteConfig(),
      loaders.getThemeConfig(),
      loaders.getHomePage(),
      loaders.getServices(),
      loaders.getExperience(),
      loaders.getAbout(),
      loaders.getContact(),
      loaders.getNow(),
      loaders.getExperiments(),
      loaders.getProjects(),
      loaders.getWritingList(),
      loaders.getCustomPages(),
    ]);

  console.log(
    `Validated JSON content for "${site.identity.fullName}" (light: ${theme.light.background}, dark: ${theme.dark.background}, home blocks: ${home.blocks.length}, services: ${services.items.length}, experience: ${experience.entries.length}, projects: ${projects.length}, writing: ${writing.length}, custom pages: ${customPages.length}, about FAQ: ${about.faq.length}, contact channels: ${contact.direct.length}, now sections: ${now.sections.length}, lab items: ${experiments.items.length}).`
  );
}

main().catch((err) => {
  console.error((err as Error).message);
  process.exit(1);
});

