import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const SITE_ORIGIN = 'https://carlomatic.com';
const HERO_PRELOAD =
  '<link rel="preload" as="image" href="/carlo-matic-ceo-interactive-pioneers-profile.webp" type="image/webp" fetchpriority="high" />';

const routes = [
  {
    route: '/',
    output: path.join(distDir, 'index.html'),
    lang: 'en',
    title: 'Carlo Matic | Digital Innovator & Future Tech Strategist',
    description:
      'Digital Innovator, CEO of Interactive Pioneers & Angel Investor. Shaping the future of Interaction, AI & Brands. Host of Die Nerd Show.',
    canonical: `${SITE_ORIGIN}/`,
    enUrl: `${SITE_ORIGIN}/`,
    deUrl: `${SITE_ORIGIN}/de`,
    ogType: 'profile',
    isHome: true,
    noindex: false,
  },
  {
    route: '/de',
    output: path.join(distDir, 'de.html'),
    lang: 'de',
    title: 'Carlo Matic | Digitaler Innovator & Future Tech Strategist',
    description:
      'Digitaler Innovator, CEO von Interactive Pioneers & Angel Investor. Die Zukunft von Interaktion, KI & Marken gestalten. Host von Die Nerd Show.',
    canonical: `${SITE_ORIGIN}/de`,
    enUrl: `${SITE_ORIGIN}/`,
    deUrl: `${SITE_ORIGIN}/de`,
    ogType: 'profile',
    isHome: true,
    noindex: false,
  },
  {
    route: '/imprint',
    output: path.join(distDir, 'imprint.html'),
    lang: 'en',
    title: 'Imprint | Carlo Matic',
    description:
      'Legal notice (Impressum) and contact details for Carlo Matic, Belvedereallee 5, 52070 Aachen, Germany.',
    canonical: `${SITE_ORIGIN}/imprint`,
    enUrl: `${SITE_ORIGIN}/imprint`,
    deUrl: `${SITE_ORIGIN}/de/imprint`,
    ogType: 'website',
    isHome: false,
    noindex: false,
  },
  {
    route: '/de/imprint',
    output: path.join(distDir, 'de', 'imprint.html'),
    lang: 'de',
    title: 'Impressum | Carlo Matic',
    description:
      'Impressum und Kontaktdaten von Carlo Matic, Belvedereallee 5, 52070 Aachen, Deutschland.',
    canonical: `${SITE_ORIGIN}/de/imprint`,
    enUrl: `${SITE_ORIGIN}/imprint`,
    deUrl: `${SITE_ORIGIN}/de/imprint`,
    ogType: 'website',
    isHome: false,
    noindex: false,
  },
  {
    route: '/privacy',
    output: path.join(distDir, 'privacy.html'),
    lang: 'en',
    title: 'Privacy Policy | Carlo Matic',
    description:
      'Privacy Policy (Datenschutzerklärung) for carlomatic.com regarding hosting, analytics, external media, and GDPR rights.',
    canonical: `${SITE_ORIGIN}/privacy`,
    enUrl: `${SITE_ORIGIN}/privacy`,
    deUrl: `${SITE_ORIGIN}/de/privacy`,
    ogType: 'website',
    isHome: false,
    noindex: false,
  },
  {
    route: '/de/privacy',
    output: path.join(distDir, 'de', 'privacy.html'),
    lang: 'de',
    title: 'Datenschutzerklärung | Carlo Matic',
    description:
      'Datenschutzerklärung für carlomatic.com zu Hosting, Analyse, externen Medien und Betroffenenrechten nach DSGVO.',
    canonical: `${SITE_ORIGIN}/de/privacy`,
    enUrl: `${SITE_ORIGIN}/privacy`,
    deUrl: `${SITE_ORIGIN}/de/privacy`,
    ogType: 'website',
    isHome: false,
    noindex: false,
  },
  {
    route: '/404',
    output: path.join(distDir, '404.html'),
    lang: 'en',
    title: 'Page Not Found | Carlo Matic',
    description: 'The requested page on carlomatic.com could not be found.',
    canonical: `${SITE_ORIGIN}/`,
    enUrl: `${SITE_ORIGIN}/`,
    deUrl: `${SITE_ORIGIN}/de`,
    ogType: 'website',
    isHome: false,
    noindex: true,
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceStrict(source, pattern, replacement, label) {
  let matched = false;
  const result = source.replace(pattern, () => {
    matched = true;
    return replacement;
  });
  if (!matched) {
    throw new Error(`[prerender] Failed to match placeholder/tag: ${label}`);
  }
  return result;
}

function buildWebPageJsonLd({ canonical, title, lang }) {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: title,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        about: { '@id': `${SITE_ORIGIN}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Carlo Matic',
            item: lang === 'de' ? `${SITE_ORIGIN}/de` : `${SITE_ORIGIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: title,
            item: canonical,
          },
        ],
      },
    ],
  };
  return `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n  </script>`;
}

function applyRouteMeta(template, config, appHtml) {
  const safeTitle = escapeHtml(config.title);
  const safeDesc = escapeHtml(config.description);
  const safeCanonical = escapeHtml(config.canonical);
  const safeEnUrl = escapeHtml(config.enUrl);
  const safeDeUrl = escapeHtml(config.deUrl);
  const robotsValue = config.noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const ogLocale = config.lang === 'de' ? 'de_DE' : 'en_US';
  const ogLocaleAlt = config.lang === 'de' ? 'en_US' : 'de_DE';

  let html = template;
  html = replaceStrict(html, /<html lang="[^"]+">/, `<html lang="${config.lang}">`, 'html lang');
  html = replaceStrict(
    html,
    '<!--PRELOAD_PLACEHOLDER-->',
    config.isHome ? HERO_PRELOAD : '',
    'PRELOAD_PLACEHOLDER'
  );
  html = replaceStrict(html, /<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`, 'title');
  html = replaceStrict(
    html,
    /<meta name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${safeDesc}" />`,
    'meta description'
  );
  html = replaceStrict(
    html,
    /<meta name="robots"[\s\S]*?\/>/,
    `<meta name="robots" content="${robotsValue}" />`,
    'meta robots'
  );
  html = replaceStrict(
    html,
    /<link rel="canonical"[\s\S]*?\/>/,
    config.noindex ? '' : `<link rel="canonical" href="${safeCanonical}" />`,
    'link canonical'
  );
  html = replaceStrict(
    html,
    /<link rel="alternate" hreflang="en"[\s\S]*?\/>/,
    config.noindex ? '' : `<link rel="alternate" hreflang="en" href="${safeEnUrl}" />`,
    'hreflang en'
  );
  html = replaceStrict(
    html,
    /<link rel="alternate" hreflang="de"[\s\S]*?\/>/,
    config.noindex ? '' : `<link rel="alternate" hreflang="de" href="${safeDeUrl}" />`,
    'hreflang de'
  );
  html = replaceStrict(
    html,
    /<link rel="alternate" hreflang="x-default"[\s\S]*?\/>/,
    config.noindex ? '' : `<link rel="alternate" hreflang="x-default" href="${safeEnUrl}" />`,
    'hreflang x-default'
  );
  html = replaceStrict(
    html,
    /<meta property="og:type"[\s\S]*?\/>/,
    `<meta property="og:type" content="${config.ogType}" />`,
    'og:type'
  );
  html = replaceStrict(
    html,
    /<meta property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${safeCanonical}" />`,
    'og:url'
  );
  html = replaceStrict(
    html,
    /<meta property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${safeTitle}" />`,
    'og:title'
  );
  html = replaceStrict(
    html,
    /<meta property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${safeDesc}" />`,
    'og:description'
  );
  html = replaceStrict(
    html,
    /<meta property="og:locale"[\s\S]*?\/>/,
    `<meta property="og:locale" content="${ogLocale}" />`,
    'og:locale'
  );
  html = replaceStrict(
    html,
    /<meta property="og:locale:alternate"[\s\S]*?\/>/,
    `<meta property="og:locale:alternate" content="${ogLocaleAlt}" />`,
    'og:locale:alternate'
  );
  html = replaceStrict(
    html,
    /<meta name="twitter:url"[\s\S]*?\/>/,
    `<meta name="twitter:url" content="${safeCanonical}" />`,
    'twitter:url'
  );
  html = replaceStrict(
    html,
    /<meta name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    'twitter:title'
  );
  html = replaceStrict(
    html,
    /<meta name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    'twitter:description'
  );

  if (!config.isHome) {
    html = html
      .replace(/\s*<meta property="profile:first_name"[\s\S]*?\/>/, '')
      .replace(/\s*<meta property="profile:last_name"[\s\S]*?\/>/, '');
    html = replaceStrict(
      html,
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      config.noindex ? '' : buildWebPageJsonLd(config),
      'json-ld'
    );
  } else if (config.lang === 'de') {
    html = html.replace(
      '"url": "https://carlomatic.com/",\n          "name": "Carlo Matic | Digital Innovator & Future Tech Strategist",\n          "dateModified": "2026-12-06",\n          "isPartOf": {\n            "@id": "https://carlomatic.com/#website"\n          },\n          "mainEntity": {\n            "@id": "https://carlomatic.com/#person"\n          },\n          "inLanguage": "en"',
      () =>
        '"url": "https://carlomatic.com/de",\n          "name": "Carlo Matic | Digitaler Innovator & Future Tech Strategist",\n          "dateModified": "2026-12-06",\n          "isPartOf": {\n            "@id": "https://carlomatic.com/#website"\n          },\n          "mainEntity": {\n            "@id": "https://carlomatic.com/#person"\n          },\n          "inLanguage": "de"'
    );
  }

  html = replaceStrict(html, '<div id="root"></div>', `<div id="root">${appHtml}</div>`, 'root div');
  return html;
}

async function run() {
  const ssrEntryPath = path.join(ssrDir, 'entry-prerender.js');
  const { renderRoute } = await import(pathToFileURL(ssrEntryPath).href);
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

  for (const config of routes) {
    const appHtml = renderRoute(config.route);
    if (appHtml.includes('opacity:0')) {
      throw new Error(`[prerender] Route ${config.route} serialized inline opacity:0!`);
    }
    const html = applyRouteMeta(template, config, appHtml);
    fs.mkdirSync(path.dirname(config.output), { recursive: true });
    fs.writeFileSync(config.output, html, 'utf-8');
    console.log(`[prerender] Generated ${path.relative(rootDir, config.output)} (${html.length} bytes)`);
  }

  // Remove any legacy directory index routes if present
  for (const legacyDir of ['imprint', 'privacy']) {
    const p = path.join(distDir, legacyDir);
    if (fs.existsSync(p) && fs.statSync(p).isDirectory()) {
      fs.rmSync(p, { recursive: true, force: true });
    }
  }

  // Clean up temporary SSR bundle
  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
