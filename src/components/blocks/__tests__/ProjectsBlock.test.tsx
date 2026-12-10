// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ProjectData } from '@/lib/content/schemas';
import { ProjectsBlock } from '../ProjectsBlock';

vi.mock('next/image', () => ({
  default: (props: Record<string, unknown>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={String(props.alt ?? '')} src={String(props.src ?? '')} />
  ),
}));

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    scroll,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
    scroll?: boolean;
    [key: string]: unknown;
  }) => {
    void scroll;
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  },
}));

vi.mock('@/components/providers/ExperienceProvider', () => ({
  useExperience: () => ({ enabled: false, reducedMotion: true, scenes: false }),
}));

vi.mock('@/components/ui/Reveal', () => ({
  Reveal: ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div className={className}>{children}</div>
  ),
}));

function makeProject(index: number): ProjectData {
  return {
    slug: `project-${index}`,
    order: index,
    featured: true,
    title: `Project ${index}`,
    subtitle: `Subtitle for project ${index}`,
    category: 'Systems',
    year: '2026',
    hasVideo: false,
    screenshots: [],
    previewVariant: 'default',
    platforms: ['Web'],
    stack: ['TypeScript', 'Next.js'],
    overview: `Overview for project ${index}`,
    architecture: 'Modular Edge',
    highlights: [`Highlight A for ${index}`, `Highlight B for ${index}`],
    keyFeatures: [`Feature ${index}`],
    metrics: [{ label: 'Latency', value: '12ms' }],
    roadmap: [],
    links: { github: `https://github.com/example/project-${index}` },
  };
}

describe('ProjectsBlock', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === '(min-width: 1024px)',
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
    Element.prototype.scrollTo = vi.fn();
  });

  afterEach(() => {
    cleanup();
  });

  it('switches the active project via the left index and marks buried cards inert', () => {
    const projects = [makeProject(1), makeProject(2), makeProject(3)];
    const { container } = render(
      <ProjectsBlock
        eyebrow="Selected Work"
        headlineLine1="Built to"
        headlineLine2="Endure"
        subtitle="A curated deck."
        projects={projects}
      />
    );

    const indexNav = screen.getByRole('navigation', { name: 'Projects index' });
    const navButtons = indexNav.querySelectorAll('button');
    expect(navButtons[0]).toHaveAttribute('aria-current', 'true');
    expect(navButtons[1]).not.toHaveAttribute('aria-current');

    const cards = container.querySelectorAll('[data-deck-card]');
    expect(cards[0].querySelector('[inert]')).toBeNull();
    expect(cards[1].querySelector('[inert]')).not.toBeNull();

    fireEvent.click(navButtons[1]);

    expect(navButtons[1]).toHaveAttribute('aria-current', 'true');
    expect(navButtons[0]).not.toHaveAttribute('aria-current');
    expect(cards[1].querySelector('[inert]')).toBeNull();
    expect(cards[0].querySelector('[inert]')).not.toBeNull();
  });

  it('promotes a peeking card when its deck overlay button is clicked', () => {
    const projects = [makeProject(1), makeProject(2), makeProject(3)];
    render(
      <ProjectsBlock
        eyebrow="Selected Work"
        headlineLine1="Built to"
        headlineLine2="Endure"
        subtitle="A curated deck."
        projects={projects}
      />
    );

    const peekButtons = screen.getAllByRole('button', { name: 'Show Project 3' });
    fireEvent.click(peekButtons[0]);

    const indexNav = screen.getByRole('navigation', { name: 'Projects index' });
    const navButtons = indexNav.querySelectorAll('button');
    expect(navButtons[2]).toHaveAttribute('aria-current', 'true');
  });

  it('renders safely with 0 or 1 project without crashing', () => {
    const { rerender } = render(
      <ProjectsBlock
        eyebrow="Selected Work"
        headlineLine1="Built to"
        headlineLine2="Endure"
        subtitle="Empty."
        projects={[]}
      />
    );
    expect(screen.getByText('Selected Work')).toBeInTheDocument();

    rerender(
      <ProjectsBlock
        eyebrow="Selected Work"
        headlineLine1="Built to"
        headlineLine2="Endure"
        subtitle="Single."
        projects={[makeProject(1)]}
      />
    );
    expect(screen.getAllByText('Project 1').length).toBeGreaterThan(0);
  });
});
