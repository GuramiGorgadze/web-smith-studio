// Facts about the studio that are the same in every language. Edit here and the whole site follows.
// The words (tagline, description, promises, availability ...) live in src/content/<language>/site.js.

export const site = {
  name: "Web Smith Studio",
  shortName: "Web Smith",
  url: import.meta.env.VITE_SITE_URL || "https://websmith.studio",
  email: import.meta.env.VITE_CONTACT_EMAIL || "g.gorgadze111@gmail.com",
  founded: 2026,

  // Shown in the footer ("find us") and on the contact page. Add more as the studio opens them.
  socials: [{ label: "Instagram", href: "https://www.instagram.com/studio.websmith" }],
};
