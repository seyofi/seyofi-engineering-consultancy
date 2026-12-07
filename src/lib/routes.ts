import { projects } from '@/content/projects';

/** Every page of the site, without its language prefix. */
export const sitePaths: string[] = [
  '',
  'services',
  'projects',
  ...projects.map((project) => `projects/${project.slug}`),
  'process',
  'about',
  'consultation',
  'contact',
  'privacy',
  'terms',
];
