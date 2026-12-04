// The packages shown in the packages section of the home page. A package's price is the starting price of the
// estimator's site type named in `type` (src/lib/estimator.js), in the visitor's currency, so there is no price to
// keep in step here. `id`, `type` and `featured` are the same in every language; the rest is words.

export const pricingTiers = [
  {
    id: "launch",
    name: "Launch",
    tagline: "One focused page that turns visitors into inquiries.",
    cta: "Start with Launch",
    type: "landing",
    featured: false,
    features: [
      "Single custom-designed landing page",
      "Mobile-first and fully responsive",
      "Contact form with email alerts",
      "On-page SEO and social sharing cards",
      "Delivered in about 1 to 2 weeks",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "A complete website for a business or organization.",
    cta: "Start with Business",
    type: "business",
    featured: true,
    badge: "Most popular",
    features: [
      "Up to 5 custom pages (more can be added)",
      "Content editor so you can update text and images",
      "Local SEO and Google Business set-up",
      "Analytics, forms and newsletter hook-up",
      "Delivered in about 3 to 5 weeks",
    ],
  },
];

// Under the "Add domain and hosting" switch. {hostingPrice} is filled in the visitor's currency.
export const hostingNote =
  "We register your domain in your name, host the site on fast, secure hosting and make the changes you ask for later, for {hostingPrice} a year.";

// Shown on the pricing page under "How pricing works". These are sample terms: edit them to match how you really work.
export const pricingPrinciples = [
  {
    icon: "shield",
    title: "A fixed price, in writing",
    body: "After your free call you receive a scope and a price you can hold us to. If you want something added later, we agree the cost before any work happens.",
  },
  {
    icon: "gauge",
    title: "Pay as the work progresses",
    body: "A deposit starts the project and the balance follows milestones you can see, so you never pay far ahead of the work.",
  },
  {
    icon: "key",
    title: "No lock-in, ever",
    body: "Everything is in your name, from the code to the domain. You stay because the service is good, not because you are stuck.",
  },
];
