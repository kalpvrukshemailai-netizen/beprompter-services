import { WEB_DEVELOPMENT_CATEGORY } from "./webDevelopment";
import { APP_DEVELOPMENT_CATEGORY } from "./appDevelopment";
import { MARKETING_CATEGORY } from "./marketing";
import { SEO_SERVICES_CATEGORY } from "./seoServices";
import type { ServiceCategory, SubServiceItem } from "./types";

export * from "./types";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  WEB_DEVELOPMENT_CATEGORY,
  APP_DEVELOPMENT_CATEGORY,
  MARKETING_CATEGORY,
  SEO_SERVICES_CATEGORY
];

export const ALL_SUB_SERVICES: SubServiceItem[] = SERVICE_CATEGORIES.flatMap(
  (category) => category.services
);

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((c) => c.slug === slug);
}

const LEGACY_SERVICE_SLUG_MAP: Record<string, string> = {
  "woocommerce-development": "wordpress-development",
  "shopify-woocommerce-seo": "shopify-wordpress-seo"
};

export function getServiceBySlug(
  slug: string
): { category: ServiceCategory; service: SubServiceItem } | undefined {
  const normalizedSlug = LEGACY_SERVICE_SLUG_MAP[slug] ?? slug;
  for (const category of SERVICE_CATEGORIES) {
    const found = category.services.find((s) => s.slug === normalizedSlug);
    if (found) {
      return { category, service: found };
    }
  }
  return undefined;
}
