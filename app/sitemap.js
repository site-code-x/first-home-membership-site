const base = 'https://www.firsthome.example';

const routes = [
  '',
  '/how-it-works',
  '/membership',
  '/pricing',
  '/faq',
  '/for-partners',
  '/about',
  '/contact',
  '/resources',
  '/support',
  '/privacy',
  '/terms',
  '/sign-in',
  '/resources/what-first-time-homeowners-are-not-prepared-for',
  '/resources/what-to-fix-now-vs-what-can-wait',
  '/resources/hidden-costs-of-owning-your-first-home',
  '/resources/how-to-think-about-your-first-year',
  '/resources/common-expensive-mistakes-after-buying',
  '/resources/prepare-for-home-repairs-without-panicking',
];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route.startsWith('/resources/') ? 'monthly' : 'weekly',
    priority: route === '' ? 1 : 0.7,
  }));
}
