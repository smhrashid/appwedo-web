import { existsSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { HERO_SLIDES } from '../../src/data/hero';
import { FOOTER_COLUMNS, NAV_MENUS } from '../../src/data/navigation';
import { PHOTOS } from '../../src/data/photos';
import { PRODUCTS } from '../../src/data/products';
import { SERVICES } from '../../src/data/services';
import { TEAM_MEMBERS } from '../../src/data/team';

const addresses = new Set([
  ...['/', '/about', '/mission', '/service', '/product', '/uiux', '/team', '/support', '/location', '/contact', '/inquiry'],
  ...SERVICES.map(({ slug }) => `/service/${slug}`),
  ...PRODUCTS.map(({ slug }) => `/product/${slug}`),
  ...TEAM_MEMBERS.map(({ slug }) => `/team/${slug}`),
]);

/** Every "to" address anywhere inside the given data. */
function linksIn(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.flatMap(linksIn);
  }
  if (typeof value === 'object' && value !== null) {
    return Object.entries(value).flatMap(([key, item]) =>
      key === 'to' && typeof item === 'string' ? [item] : linksIn(item)
    );
  }
  return [];
}

describe('site content', () => {
  test('every photo exists in both sizes', () => {
    const missing = Object.keys(PHOTOS).flatMap((name) =>
      [640, 1400].map((width) => `public/asset/img/photos/${name}-${width}.webp`).filter((path) => !existsSync(path))
    );
    expect(missing).toEqual([]);
  });

  test('menu, footer and hero links lead to a page', () => {
    const links = linksIn([NAV_MENUS, FOOTER_COLUMNS, HERO_SLIDES]);
    expect(links.length).toBeGreaterThan(20);
    expect(links.filter((link) => !addresses.has(link.split(/[?#]/)[0]))).toEqual([]);
  });

  test.each([
    ['services', SERVICES],
    ['products', PRODUCTS],
    ['team members', TEAM_MEMBERS],
  ])('%s have different addresses', (_name, items) => {
    expect(new Set(items.map(({ slug }) => slug)).size).toBe(items.length);
  });
});
