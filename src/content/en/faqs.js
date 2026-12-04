// Answers may quote prices with marks: {landingPrice}, {businessPrice}, {hostingPrice} (one per site type and add-on in
// src/lib/estimator.js). They are filled in the currency the visitor picked, so never write a price here by hand.
export const faqs = [
  {
    id: "cost",
    question: "How much does a website cost?",
    answer:
      "A landing page starts around {landingPrice} and a full business or organization website around {businessPrice}. Your exact price depends on the number of pages and the features you add, such as a content editor, a blog or more languages. If you want us to handle your domain and hosting, that is {hostingPrice} a year. After a free call you receive a fixed, written quote, and the live estimator on this page gives you a realistic range in the meantime.",
  },
  {
    id: "time",
    question: "How long does a project take?",
    answer:
      "A landing page usually ships in one to two weeks and a business website in three to five. The biggest variable is how quickly content and feedback arrive, so we agree a schedule with dates before we start.",
  },
  {
    id: "own",
    question: "Do I own the website?",
    answer:
      "Yes, completely. The code, design files, domain and hosting accounts are in your name. If you ever want another team to take over, we hand everything across with documentation.",
  },
  {
    id: "need",
    question: "What do you need from me?",
    answer:
      "A clear idea of your goals, your logo and brand colors if you have them, and your text and photos. Do not have them yet? We can write the copy for you as an add-on and help you source photography.",
  },
  {
    id: "edit",
    question: "Can I edit the site myself afterwards?",
    answer:
      "If you add the content editor, yes. You can change text, images, prices and blog posts from a friendly dashboard and we will walk you through it in a short training session. Prefer not to? With our domain and hosting option, we make the changes for you.",
  },
  {
    id: "hosting",
    question: "Do you handle domains and hosting?",
    answer:
      "Yes, if you want us to. For {hostingPrice} a year we register your domain in your name, host the site on fast, secure hosting, connect everything and make the changes you ask for during the year. Prefer a provider you already use? We set the site up there instead.",
  },
  {
    id: "global",
    question: "Do you work with businesses in other countries?",
    answer:
      "Yes. We are remote-first and work with clients worldwide. Calls are scheduled around your time zone, and multilingual sites are available when your customers speak more than one language.",
  },
  {
    id: "after",
    question: "What happens after launch?",
    answer:
      "Every project includes a period of post-launch support for fixes. After that, changes are included with our domain and hosting option; without it, we agree the price of each change before we start.",
  },
];

export const faqAside = {
  title: "For business owners",
  points: [
    "Fixed, written quotes with no surprise invoices.",
    "You own the code, the design and the domain.",
    "Plain-English updates at every milestone.",
  ],
};
