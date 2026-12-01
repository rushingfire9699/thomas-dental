import { useEffect } from 'react';
import { useLocation } from 'wouter';
import {
  getCanonicalUrl,
  getPageMetadata,
  getStructuredData,
  isOfficialSiteHost,
  openGraphImage,
} from '@/lib/seo';

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }

  element.content = content;
}

export default function SeoMetadata() {
  const [location] = useLocation();

  useEffect(() => {
    const page = getPageMetadata(location);
    const title = page?.title ?? 'Page not found | Thomas Dental';
    const description =
      page?.description ??
      'The page you requested could not be found on the Thomas Dental website.';
    const canonicalUrl = getCanonicalUrl(location);
    const allowIndexing =
      Boolean(page) && isOfficialSiteHost(window.location.hostname);

    document.title = title;
    setMeta('name', 'description', description);
    setMeta(
      'name',
      'robots',
      allowIndexing ? 'index, follow' : 'noindex, follow',
    );
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:locale', 'en_US');
    setMeta('property', 'og:site_name', 'Thomas Dental');
    setMeta('property', 'og:image', openGraphImage);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', openGraphImage);

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = canonicalUrl;

    let structuredData = document.head.querySelector<HTMLScriptElement>(
      '#structured-data',
    );
    if (!structuredData) {
      structuredData = document.createElement('script');
      structuredData.id = 'structured-data';
      structuredData.type = 'application/ld+json';
      document.head.append(structuredData);
    }
    structuredData.textContent = JSON.stringify(getStructuredData(location));
  }, [location]);

  return null;
}
