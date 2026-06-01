import { Helmet } from 'react-helmet-async';
import { personal } from '../../data';

const defaultDescription =
  'Kufree Ebebe is a mobile application developer building React Native, Expo, iOS, and Android apps with polished UX, reliable integrations, and production-ready releases.';

const siteUrl = 'https://kufreeebebe.dev';
const defaultImage = `${siteUrl}/og-image.png`;

export default function SEO({
  title,
  description = defaultDescription,
  path = '/',
  keywords = [],
  type = 'website',
}) {
  const pageTitle = title ? `${title} | ${personal.name}` : `${personal.name} | ${personal.title}`;
  const canonical = `${siteUrl}${path}`;
  const keywordContent = [
    personal.name,
    personal.title,
    'Mobile Application Developer',
    'React Native Developer',
    'Expo Developer',
    'iOS Developer',
    'Android Developer',
    ...keywords,
  ].join(', ');

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personal.name,
    url: siteUrl,
    email: personal.email,
    jobTitle: personal.title,
    description,
    sameAs: [personal.github, personal.linkedin, personal.twitter],
    knowsAbout: ['React Native', 'Expo', 'TypeScript', 'iOS', 'Android', 'Firebase', 'Mobile UX'],
  };

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="title" content={pageTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywordContent} />
      <meta name="author" content={personal.name} />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={defaultImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={defaultImage} />

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
}
