import type { ProductExternalLink } from '../types';

const LOCAL_HOST_PATTERN = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/;

/** Links to a developer machine only work during development, so visitors never see them. */
export function getVisibleLinks(links: ProductExternalLink[] = []): ProductExternalLink[] {
  return import.meta.env.DEV ? links : links.filter((link) => !LOCAL_HOST_PATTERN.test(link.url));
}

export function mapUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}
