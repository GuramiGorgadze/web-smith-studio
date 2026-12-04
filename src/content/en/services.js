// `slug`, `icon`, `from`, `gel`, `recurring` and `contactType` are the same in every language; the rest is words.
// `from` is the starting price in US dollars (the lari price is worked out from it, see src/lib/currency.js), and `gel`
// fixes the lari price instead. `recurring: "yearly"` means the price is per year. Keep the prices of landing pages,
// business websites and domain and hosting in step with src/lib/estimator.js (the tests check).

export const services = [
  {
    slug: "business-websites",
    icon: "layout",
    eyebrow: "most popular",
    title: "Business and organization websites",
    summary: "Fast, polished multi-page sites for businesses, organizations and growing brands.",
    description:
      "Everything a business or organization needs to look credible and get found: a custom design, clear messaging, mobile-first pages, local search set-up and a simple way to update your own content. Add a blog or news section, more languages and copywriting whenever you need them.",
    bullets: [
      "Custom design, never a template",
      "Up to 25 pages with clear navigation",
      "Content editor, blog and news on request",
      "Local SEO and Google Business set-up",
    ],
    idealFor: "Cafés, clinics, studios, consultants, trades, schools and non-profits.",
    from: 700,
    contactType: "business",
  },
  {
    slug: "landing-pages",
    icon: "rocket",
    eyebrow: "one page, one goal",
    title: "Landing pages",
    summary: "One focused page that turns visitors into calls, sign-ups and inquiries.",
    description:
      "For a launch, a campaign, an event or a new business that needs to be online fast: one carefully structured page with a single clear call to action, a contact form and everything set up so people can find and share it.",
    bullets: [
      "Custom design built around one goal",
      "Contact form with email alerts",
      "On-page SEO and social sharing cards",
      "Live in about 1 to 2 weeks",
    ],
    idealFor: "Launches, campaigns, events, single products and new businesses.",
    from: 300,
    contactType: "landing",
  },
  {
    slug: "redesigns",
    icon: "brush",
    eyebrow: "fresh start",
    title: "Redesigns and migrations",
    summary: "Modernize an aging site without losing the rankings you earned.",
    description:
      "We audit what works, rebuild what does not and handle the move carefully: redirects, content migration and search-ranking protection so launch day is a non-event.",
    bullets: [
      "Free review of your current site",
      "Content and URL migration plan",
      "301 redirects and ranking checks",
      "New design, faster platform",
    ],
    idealFor: "Businesses with a dated, slow or hard-to-edit website.",
    from: 550,
    contactType: "redesign",
  },
  {
    slug: "seo-performance",
    icon: "gauge",
    eyebrow: "be found, be fast",
    title: "SEO and performance",
    summary: "Technical SEO and Core Web Vitals tuning that you can measure.",
    description:
      "Speed, structure and search visibility built in from day one or tuned onto an existing site: image and font optimization, schema markup, sitemaps and monthly reporting in plain language.",
    bullets: [
      "Core Web Vitals tuning",
      "Structured data and sitemaps",
      "Keyword and content planning",
      "Monthly plain-English reports",
    ],
    idealFor: "Sites that look good but are slow or hard to find.",
    from: 200,
    contactType: "seo",
  },
  {
    slug: "domain-hosting",
    icon: "globe",
    eyebrow: "online, in your name",
    title: "Domain and hosting",
    summary: "Your domain and hosting for a year, plus the changes you want along the way, handled by us.",
    description:
      "We register your domain in your name, put the site on fast, secure hosting with HTTPS and connect everything, so it is online the day it launches. For that year, the changes you ask for are included too. Add it to any website we build, or to a site you already have.",
    bullets: [
      "Domain registered in your name",
      "Fast, secure hosting with HTTPS",
      "Set up and connected for you",
      "Your later changes included",
      "A reminder before every renewal",
    ],
    idealFor: "New sites, and anyone who would rather not deal with registrars and servers.",
    from: 75,
    gel: 200,
    recurring: "yearly",
    contactType: "hosting",
  },
];
