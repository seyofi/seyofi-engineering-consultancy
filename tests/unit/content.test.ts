import { describe, expect, it } from 'vitest';
import { cities } from '@/components/forms/options';
import { cityLabels, filterProjects, projectCities, projects, projectTypes, typeLabels } from '@/content/projects';
import { serviceKeys, services } from '@/content/services';
import { regionStyles, styleKeys } from '@/content/styles';
import { ui } from '@/content/ui';
import { localePath, switchLocale } from '@/lib/i18n';
import { sitePaths } from '@/lib/routes';

describe('content', () => {
  it('has one entry per service key', () => {
    expect(services.map((service) => service.key).sort()).toEqual([...serviceKeys].sort());
  });

  it('gives every service an example project that really used it', () => {
    for (const service of services) {
      const example = projects.find((project) => project.slug === service.example);
      expect(example?.services, service.key).toContain(service.key);
    }
  });

  it('has unique slugs and known types, cities and services', () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length);
    for (const project of projects) {
      expect(projectTypes).toContain(project.type);
      expect(projectCities).toContain(project.city);
      expect(typeLabels[project.type]).toBeDefined();
      expect(cityLabels[project.city]).toBeDefined();
      for (const key of project.services) expect(serviceKeys).toContain(key);
      expect(project.work.ar).toHaveLength(project.work.en.length);
      expect(project.handover.ar).toHaveLength(project.handover.en.length);
    }
  });

  it('has the same interface strings in both languages', () => {
    expect(Object.keys(ui.en)).toEqual(Object.keys(ui.ar));
  });
});

describe('filtering', () => {
  it('combines type and city, and can come back empty', () => {
    expect(filterProjects(projects, 'all', 'all')).toHaveLength(projects.length);
    expect(filterProjects(projects, 'residential', 'riyadh').map((project) => project.slug)).toEqual(['courtyard-villa']);
    expect(filterProjects(projects, 'industrial', 'abha')).toEqual([]);
  });
});

describe('paths', () => {
  it('builds localized paths with a trailing slash', () => {
    expect(localePath('ar')).toBe('/ar/');
    expect(localePath('en', 'services')).toBe('/en/services/');
    expect(localePath('ar', 'services#soil')).toBe('/ar/services/#soil');
  });

  it('switches language and stays on the page', () => {
    expect(switchLocale('/ar/projects/cold-store/', 'en')).toBe('/en/projects/cold-store/');
    expect(switchLocale('/en', 'ar')).toBe('/ar/');
  });

  it('offers a style for each key, in a city the request form knows', () => {
    expect(regionStyles.map((style) => style.key)).toEqual([...styleKeys]);
    const known = cities.map((city) => city.value);
    for (const style of regionStyles) expect(known, style.key).toContain(style.city);
  });

  it('lists each page once', () => {
    expect(new Set(sitePaths).size).toBe(sitePaths.length);
  });
});
