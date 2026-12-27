import { practiceInfo } from '@/lib/practice-info';
import { socialProfiles } from '@/lib/social-links';
import { sitePages } from '@/lib/site-pages';

export const preferredSiteOrigin = 'https://thomasdentalflorida.com';
export const openGraphImage = `${preferredSiteOrigin}/thomas-dental-brand-card.png`;
export const businessId = `${preferredSiteOrigin}/#dentist`;
const websiteId = `${preferredSiteOrigin}/#website`;

export function isOfficialSiteHost(hostname: string) {
  return (
    hostname === 'thomasdentalflorida.com' ||
    hostname === 'www.thomasdentalflorida.com'
  );
}

export function normalizeSitePath(path: string) {
  const pathOnly = path.split(/[?#]/, 1)[0] || '/';
  if (pathOnly === '/') return '/';
  return pathOnly.replace(/\/+$/, '');
}

export function getPageMetadata(path: string) {
  const normalizedPath = normalizeSitePath(path);
  return sitePages.find((page) => page.path === normalizedPath);
}

export function getCanonicalUrl(path: string) {
  const normalizedPath = normalizeSitePath(path);
  return `${preferredSiteOrigin}${normalizedPath === '/' ? '/' : normalizedPath}`;
}

export function getStructuredData(path: string) {
  const page = getPageMetadata(path);
  const canonicalUrl = getCanonicalUrl(path);
  const serviceNames = [
    'Preventive dental care',
    'Restorative dentistry',
    'Cosmetic dentistry',
    'Porcelain veneers',
    'Fillings',
    'Crowns',
    'Root canals',
    'Dental implants',
    'Oral surgery',
    'Clear aligners',
    'Smile makeovers',
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dentist',
        '@id': businessId,
        name: 'Thomas Dental',
        url: preferredSiteOrigin,
        telephone: practiceInfo.phoneHref.replace(/^tel:/, ''),
        description:
          'Private family and general dental practice in Boca Raton, Florida, led by Dr. Chase Thomas, DMD.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: practiceInfo.addressLine1,
          addressLocality: 'Boca Raton',
          addressRegion: 'FL',
          postalCode: '33486',
          addressCountry: 'US',
        },
        logo: {
          '@type': 'ImageObject',
          url: `${preferredSiteOrigin}/thomas-dental-logo-transparent.png`,
        },
        image: openGraphImage,
        sameAs: [
          practiceInfo.googleBusinessProfileUrl,
          ...socialProfiles.map((profile) => profile.href),
        ],
        employee: { '@id': `${preferredSiteOrigin}/about#dr-chase-thomas` },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
            ],
            opens: '08:00',
            closes: '16:00',
          },
        ],
        additionalProperty: {
          '@type': 'PropertyValue',
          name: 'Friday hours',
          value: 'By appointment only',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Dental services',
          itemListElement: serviceNames.map((name) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name,
              provider: { '@id': businessId },
            },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': `${preferredSiteOrigin}/about#dr-chase-thomas`,
        name: practiceInfo.doctor,
        jobTitle: 'Dentist',
        worksFor: { '@id': businessId },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: preferredSiteOrigin,
        name: 'Thomas Dental',
        publisher: { '@id': businessId },
        inLanguage: 'en-US',
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: page?.title ?? 'Page not found | Thomas Dental',
        description:
          page?.description ??
          'The page you requested could not be found on the Thomas Dental website.',
        isPartOf: { '@id': websiteId },
        about: { '@id': businessId },
        inLanguage: 'en-US',
      },
    ],
  };
}

function escapeAttribute(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function createSeoHeadMarkup(path: string, allowIndexing = true) {
  const page = getPageMetadata(path);
  const canonicalUrl = getCanonicalUrl(path);
  const title = page?.title ?? 'Page not found | Thomas Dental';
  const description =
    page?.description ??
    'The page you requested could not be found on the Thomas Dental website.';
  const robots =
    page && allowIndexing ? 'index, follow' : 'noindex, follow';
  const structuredData = serializeJsonLd(getStructuredData(path));

  return [
    `<title>${escapeAttribute(title)}</title>`,
    `<meta name="description" content="${escapeAttribute(description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${escapeAttribute(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeAttribute(title)}" />`,
    `<meta property="og:description" content="${escapeAttribute(description)}" />`,
    `<meta property="og:url" content="${escapeAttribute(canonicalUrl)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="en_US" />',
    '<meta property="og:site_name" content="Thomas Dental" />',
    `<meta property="og:image" content="${escapeAttribute(openGraphImage)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeAttribute(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttribute(description)}" />`,
    `<meta name="twitter:image" content="${escapeAttribute(openGraphImage)}" />`,
    `<script id="structured-data" type="application/ld+json">${structuredData}</script>`,
  ].join('\n    ');
}
