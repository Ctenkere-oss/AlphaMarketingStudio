/**
 * Contenu de la version anglaise du site (/en).
 *
 * Le français reste la version principale : ce fichier en est la
 * traduction. Les PRIX ne sont jamais réécrits ici : ils sont lus dans
 * content/tarifs.ts et content/site.ts, pour qu'un changement de prix
 * s'applique aux deux langues d'un coup.
 */

import type { Grille } from "./tarifs";
import type { Service } from "./services";
import { tarifsMeta, tarifsReseaux, tarifsTournage } from "./tarifs";
import { site } from "./site";
import { price } from "@/lib/langue";

const web = site.pricing.website.amount;
const entretien = site.pricing.maintenance.amount;
const jours = site.pricing.websiteDeliveryDays;

export const taxNote = site.taxes.inscrit
  ? "Prices in Canadian dollars, plus applicable taxes."
  : "Prices in Canadian dollars.";

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export type NavItem = { href: string; label: string };

export const navEn = {
  primary: [
    { href: "/en/services", label: "Services" },
    { href: "/en/about", label: "About" },
    { href: "/blogue", label: "Blog (FR)" },
    { href: "/en/contact", label: "Contact" },
  ] as NavItem[],
  servicesHref: "/en/services",
  servicesMenu: [
    {
      title: "Our core service",
      items: [{ href: "/en/services/meta-ads", label: "Meta ads" }],
    },
    {
      title: "Supporting services",
      items: [
        { href: "/en/services/website-design", label: "Website design" },
        { href: "/en/services/social-media-management", label: "Social media management" },
        { href: "/en/services/video-production", label: "Video production + marketing" },
        { href: "/en/services/local-seo", label: "Local SEO" },
      ],
    },
    {
      title: "AI agents",
      items: [
        { href: "/services/alfa-prospection-b2b", label: "ALFA — B2B prospecting (FR)" },
        { href: "/services/flair-receptionniste-ia", label: "FLAIR — AI receptionist (FR)" },
      ],
    },
  ] as { title: string; items: NavItem[] }[],
  cta: { href: "/en/book", label: "Book a call" },
  allServices: "See all services and prices",
  home: "Alpha Marketing Studio — back to home",
  mainNav: "Main navigation",
  mobileNav: "Mobile navigation",
  openMenu: "Open menu",
  closeMenu: "Close menu",
};

export const footerEn = {
  title: "Prefer to talk it through?",
  body: "Book a free call: tell us about your business and your goals, and we'll explain how we would work, what it would cost and where we'd start. No commitment.",
  cta: "Book a free call",
  groups: [
    {
      title: "Services",
      items: [
        { href: "/en/services/meta-ads", label: "Meta ads" },
        { href: "/en/services/website-design", label: "Website design" },
        { href: "/en/services/social-media-management", label: "Social media management" },
        { href: "/en/services/video-production", label: "Video production + marketing" },
        { href: "/en/services/local-seo", label: "Local SEO" },
        { href: "/en/meta-budget-calculator", label: "Meta budget calculator" },
      ],
    },
    {
      title: "Studio",
      items: [
        { href: "/en/about", label: "About" },
        { href: "/en/contact", label: "Contact" },
        { href: "/en/book", label: "Free consultation" },
        { href: "/blogue", label: "Blog (in French)" },
      ],
    },
    {
      title: "Legal",
      items: [
        { href: "/politique-de-confidentialite", label: "Privacy policy (FR)" },
        { href: "/conditions-utilisation", label: "Terms of use (FR)" },
      ],
    },
  ] as { title: string; items: NavItem[] }[],
  tagline: "Digital acquisition studio in Montréal",
  area: "Montréal, Québec. Serving Montréal, Laval, Longueuil and the North Shore.",
  rights: "All rights reserved.",
};

// ---------------------------------------------------------------------------
// Accueil
// ---------------------------------------------------------------------------

export const heroEn = {
  h1: "Customers who find you before they find your competitor.",
  lead:
    "We run Meta ad campaigns for small and mid-sized businesses in Greater Montréal — that's the core of what we do. Around it, everything that makes those campaigns more profitable: websites, social media, video production, local SEO and AI agents.",
  ctaPrimary: { href: "/en/book", label: "Book a call" },
  ctaSecondary: { href: "/en/services", label: "See our services" },
  assurances: ["Reply within 2 business days", "No commitment", "Clear monthly report"],
  tests: [
    { angle: "The price, up front", format: "15 s video", state: "Paused" },
    { angle: "The problem first", format: "30 s video", state: "Paused" },
    { angle: "Stop boosting posts", format: "20 s video", state: "Active" },
    { angle: "The demo", format: "Carousel", state: "Paused" },
    { angle: "The question on screen", format: "15 s video", state: "Paused" },
    { angle: "The dated offer", format: "Still image", state: "Paused" },
  ],
  testsTitle: "Ad test in progress",
  testsCaption:
    "Several ads run side by side, each testing a different angle. The ones that don't find their audience are switched off within days, and their budget goes to the one that stays.",
  winnerNote: "gets the others' budget",
};

export const sectorsEn = [
  "Law firms",
  "Clinics and health",
  "Accountants",
  "Restaurants",
  "Retail stores",
  "Service businesses",
];

export const problemEn = {
  title: "Three things we hear every week",
  intro: "These aren't marketing problems. They're money going out and not coming back.",
  items: [
    {
      quote: "I put $800 into Facebook last month. Nothing came of it.",
      diagnosis:
        "An ad account set up in a hurry spends its whole budget finding people who like your photos. Nobody ever told it to find buyers. The difference comes down to how the account is built and what it's asked to optimize for.",
    },
    {
      quote: "People click, but nobody calls.",
      diagnosis:
        "Traffic is almost never the problem. The landing page often is: it makes visitors work — hunt for the phone number, guess the price, fill in eleven fields. Every bit of friction you remove is one more quote request.",
    },
    {
      quote: "When people search for my service in Montréal, my competitor comes up.",
      diagnosis:
        "Local search comes down to three things: a complete, active Google Business Profile, pages that answer the exact question people type, and a site fast enough to be served first. None of them requires an ad budget.",
    },
  ],
};

export const methodEn = {
  title: "How it actually works",
  intro:
    "Four steps. The first is a free consultation: you leave with a clear idea of what we would do for you, even if we don't end up working together.",
  steps: [
    {
      name: "Consultation",
      duration: "Week 1",
      body:
        "You tell us about your business, your customers and your goals. We explain how we would work, what it would cost and where to start. It's free, with no commitment.",
    },
    {
      name: "Strategy",
      duration: "Weeks 1 to 2",
      body:
        "We pick one measurable goal: calls, quote requests, bookings or sales. From it we work out the minimum viable budget, the audiences to test and the messages to lead with. You approve before a single dollar is spent.",
    },
    {
      name: "Execution",
      duration: "Ongoing",
      body:
        "We build the account, launch the ads, then test after test. Ads that don't perform are cut quickly. The ones that work get the others' budget.",
    },
    {
      name: "Report",
      duration: "Every month",
      body:
        "A report you can read in five minutes: what was spent, what it brought in, what we're changing next month and why. Your accounts belong to you, and you see the same numbers we do at all times.",
    },
  ],
};

/** Étude de cas Barry Avocat : mêmes chiffres que content/home.ts. */
export const caseStudyEn = {
  eyebrow: "Case study · Meta ads",
  client: "Barry Avocat",
  title: "22 qualified leads from $471 in ad spend",
  context:
    "A Meta lead generation campaign for a Montréal immigration law firm, running on Facebook and Instagram from September 13 to October 13, 2026. The audience: people in Québec affected by Bill C-12, a narrow legal niche with strict deadlines.",
  chiffres: [
    { valeur: "22", libelle: "leads received in 30 days" },
    { valeur: "$21.43", libelle: "average cost per lead" },
    { valeur: "7.3%", libelle: "click-through rate, very high for Facebook and Instagram" },
    { valeur: "−53%", libelle: "drop in cost per lead between week 1 and week 4" },
  ],
  budget: "Total ad budget: $471, reaching 11,505 people in Québec.",
  qualiteTitre: "Leads that match the target profile",
  qualite: [
    { valeur: "19 / 20", libelle: "asked to be contacted about representation" },
    { valeur: "11 / 20", libelle: "files the firm could act on right away" },
    { valeur: "20 / 20", libelle: "people already in Canada, with a Canadian phone number" },
  ],
  evolutionTitre: "Cost per lead, week by week",
  evolution: [
    { periode: "Sep 13 → 19", demandes: 4, cout: 31.82 },
    { periode: "Sep 20 → 26", demandes: 5, cout: 20.94 },
    { periode: "Sep 27 → Oct 3", demandes: 5, cout: 20.98 },
    { periode: "Oct 4 → 10", demandes: 7, cout: 14.97 },
  ],
  evolutionNote:
    "At a constant daily budget. Once the learning phase was over, the algorithm found the right people: week four delivered the most leads at the lowest cost.",
  workTitle: "What we did",
  work: [
    "A lead generation campaign with a built-in Meta instant form.",
    "Audience limited to Québec. An ad set tested outside Québec produced no leads: it was stopped after $30.",
    "Weekly tracking of cost per lead, at a constant budget.",
    "Every incoming lead sorted, so the firm could call the priority files first.",
    "A final report with every metric explained in plain language.",
  ],
  contenu:
    "The studio has also managed the firm's social media since it was founded: short videos that answer the questions clients ask in consultations. The two visuals in this section come from that work.",
  source:
    "Source: campaign report dated October 15, 2026, Meta Ads Manager metrics. Lead sorting is based on the form answers.",
  siteNote: "— website designed and launched by the studio.",
  newTab: " (opens in a new tab)",
  leads: "leads",
  cta: "Talk about a similar campaign",
  visuels: [
    { src: "/images/creas/crea-4.webp", alt: "Video produced for the firm, with the client's branding" },
    { src: "/images/creas/crea-7.webp", alt: "Post marking one year of working with the firm" },
  ],
};

export const aboutShortEn = {
  title: "No middleman. Ever.",
  body: [
    "At Alpha Marketing Studio, your ad account, your campaigns, the replies to your emails and your monthly report are all handled in one place, by the studio that knows your file.",
    "No account manager passing your questions on to someone else. No junior handed your budget because you're a small client.",
  ],
  founderTitle: "Founder and paid acquisition strategist",
  cta: { href: "/en/about", label: "More about the studio" },
  photoAlt: "Ibrahima Sory Barry, founder of Alpha Marketing Studio, in a blazer and turtleneck",
};

export const faqSectionEn = {
  title: "Questions we get before you sign",
  intro:
    "These are the answers we give on the phone. If yours isn't here, write to us and we'll add the answer.",
};

export const faqsEn: { question: string; answer: string[] }[] = [
  {
    question: "How much do I need to spend on ads to get started?",
    answer: [
      "Plan on at least $20 a day in media budget, paid directly to Meta from your card: about $300 for a two-week campaign, or $600 a month. We think in daily budgets because some campaigns run for less than a month. The minimum can vary with your lead goals, but $20 a day is the baseline. Below that, campaigns collect too few conversions for decisions to be based on anything but chance.",
      "That amount is separate from our management fees. If your budget can't reach that level yet, we'll tell you on our first call and point you to your website or your Google profile instead, which cost less to fix.",
    ],
  },
  {
    question: "How much do your services cost?",
    answer: [
      `Our prices are listed on each service page. Meta ad management starts at ${price(950)} a month, social media management at ${price(349)} a month, video production with marketing at ${price(1999)}, and a website is ${price(web)}. The FLAIR AI assistant is installed from ${price(950)}, and the ALFA prospecting agent starts at ${price(650)} a month.`,
      `${taxNote} The ad budget is never included: you pay it directly to Meta. Local SEO and custom projects get a written quote before any commitment.`,
    ],
  },
  {
    question: "Who provides the videos and photos for my ads?",
    answer: [
      "In principle, you do: at minimum the videos, and your photos if you have any. We work with what you give us. Our team can handle the editing, at a price agreed with you before the project starts.",
      "No videos? Our Video production + marketing offer takes care of it: our partner videographer shoots your videos and photos on site, then we publish them on your social accounts or turn them into ads.",
    ],
  },
  {
    question: "Do I keep ownership of my ad account?",
    answer: [
      "Yes, and that's non-negotiable on our side too. The ad account and Business Manager are created in your company's name, with your email as the main admin. We access them as partners.",
      "In practice: you see the same numbers we do at all times, and if we stop working together you keep your history, your audiences and your pixel. An ad account held by an agency is one of the most expensive traps in this industry.",
    ],
  },
  {
    question: "How long before I see results?",
    answer: [
      "For Meta ads, the first leads usually come in within two to three weeks, once campaigns are out of their learning phase. The first month is as much about learning as selling: that's when we find out which ads and audiences hold up.",
      "For local SEO, your Google profile can move within two to four weeks, while service pages take three to six months. For organic content, the effect shows over six months of consistency, not three posts.",
    ],
  },
  {
    question: "Do I own the website?",
    answer: [
      `Yes. The domain is registered in your company's name and the site is yours once it's paid for. Maintenance is optional, and it's a service, not a rental: from ${price(entretien)} a month (rate varies with certain criteria). Hosting and site-specific fees are paid by you.`,
      "If you stop maintenance, we hand over the files and access, and you're free to host it wherever you like or give it to someone else. No penalty, no exit clause.",
    ],
  },
  {
    question: "Is there a long-term contract?",
    answer: [
      "It's possible. The price and terms of a long-term contract are discussed with you and agreed in writing before anything is signed.",
      "Otherwise, management mandates run month to month, with thirty days' notice on either side. That's enough to wrap up the current month cleanly and hand over anything in progress.",
      "We do ask for an informal three-month commitment at the start of an ad mandate, because judging a campaign after three weeks makes no sense. If the results aren't there after three months, the conversation is easy: the numbers are in your account, not ours.",
    ],
  },
  {
    question: "Why work with a studio rather than a big agency?",
    answer: [
      "Because at an agency, a small business budget rarely lands on the best strategist's desk. You talk to an account manager, who relays to someone you'll never meet, and part of your fees pays for that chain.",
      "Here there's no middleman: the studio that builds your ad account is also the one answering your emails and walking you through your report. The honest trade-off: we take on a limited number of mandates at a time, and sometimes we have to say no.",
    ],
  },
];

export const agentsEn = {
  label: "AI agents",
  intro:
    "The studio designs, customizes and installs custom AI agents. One finds new customers, the other answers the people who write to you or call you.",
  pageInFrench: "Full page in French",
  agents: [
    {
      nom: "ALFA",
      acronyme: "Autonomous Lead Finding Agent",
      href: "/services/alfa-prospection-b2b",
      carte:
        "An AI agent that finds B2B prospects, checks each one, writes to them from your own inbox and hands your team phone numbers to call. Built to follow Canada's anti-spam law (CASL) and Québec's Law 25.",
      prix: `From ${price(650)} / month`,
    },
    {
      nom: "FLAIR",
      acronyme: "Five Levels Artificial Intelligence Robot",
      href: "/services/flair-receptionniste-ia",
      carte:
        "A custom AI assistant that answers 24/7 by phone, text, WhatsApp, email, Instagram and Messenger, in English and French. 30-day pilot, and the assistant belongs to you.",
      prix: `From ${price(950)}`,
    },
  ],
};

export const websiteOfferEn = {
  label: "The website offer",
  title: `A ${price(web)} website, ready ${jours} business days after your answers`,
  body: `Three to six pages, written for you, built for phones first, with your Google profile set up. You see a first version before you pay anything.`,
  cta: "See what's included",
  href: "/en/services/website-design",
  orderNote: "The order form is in French; we're happy to do it with you on a 15-minute call.",
};

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

export type ServiceEn = Service & { frSlug: string };

export const servicesEn: ServiceEn[] = [
  {
    slug: "meta-ads",
    frSlug: "publicite-meta",
    tier: "principal",
    nav: "Meta ads",
    h1: "Meta ad management for Montréal small businesses",
    metaTitle: "Facebook and Instagram ads for Montréal small businesses",
    metaDescription:
      "Facebook and Instagram campaign management for Greater Montréal businesses: account structure, constant testing, optimized for the real cost of a customer.",
    promise:
      "Build the account properly, test constantly, and judge every ad on the real cost of a customer — not the cost of a click.",
    forWhom:
      "Businesses that have already tried “boosting a post” and want to know what a customer really costs them.",
    deliverables: [
      "Full setup or rebuild of the ad account and Business Manager",
      "Meta pixel and Conversions API installed, with events verified",
      "Ongoing audience testing, quickly cutting what doesn't perform",
      "Monthly report with cost per result, not just reach",
    ],
    measure: [
      "Cost per quote request, call or sale — depending on your goal",
      "Number of results delivered per $1,000 invested",
      "Ad lifespan: how many hold up past ten days",
    ],
    excluded: [
      "Google Ads and LinkedIn Ads: not our field, and we'll tell you who to talk to",
      "The ad budget itself, which you pay directly to Meta from your card",
      "Shooting the videos: see our Video production + marketing offer",
    ],
    price: `From ${price(tarifsMeta.grille.lignes[0].prix[0])} a month for ongoing management, ad budget extra. Lead handling by our AI agent available as an option for lead campaigns.`,
    intro: [
      "Meta advertising is the one part of our offer we spend time on every single day. For a business in Greater Montréal, Facebook and Instagram are still the cheapest way to reach people who have never heard of you and get them to take action within the same week.",
      "The problem is almost never the platform. It's how the account is built and what it's asked to optimize for. An account chasing clicks will deliver clicks. An account set up to deliver quote requests will deliver quote requests, often with the same budget.",
    ],
    sections: [
      {
        heading: "What's wrong with most of the accounts we open",
        paragraphs: [
          "When a business owner gives us access to their Business Manager, we almost always find the same four things. A campaign objective set to engagement or traffic, because that's the default when you click “Boost”. A pixel installed but no conversion event configured, so the algorithm has no idea what counts as success. Eight ad sets sharing $600 a month, so none of them gathers enough data to exit the learning phase. And a single ad, live for four months, that has worn out its audience.",
          "None of these problems takes more money to fix. They take someone opening the account and putting things back in the right order.",
        ],
      },
      {
        heading: "The account structure we build",
        paragraphs: [
          "We use a deliberately simple structure, because a small business budget can't support complexity. One campaign per business goal, rarely more than two at once. Inside, two or three ad sets at most: a broad audience left to the algorithm, a retargeting audience of site visitors and people who watched more than half of a video, and sometimes a lookalike audience built from your customer list.",
          "The budget is managed at the campaign level rather than split by hand between ad sets. Meta allocates better than a human, as long as it has enough volume in one place. Under $1,000 a month, multiplying ad sets is the fastest way to never leave the learning phase.",
        ],
      },
      {
        heading: "The content of your ads",
        paragraphs: [
          "The media used in your ads is provided by you: at minimum the videos, and your photos if you have any. We work with the number of videos you give us.",
          "Our team can do the editing. Its price depends on the number of files provided, and we agree on it with you before the mandate starts.",
        ],
        link: {
          before: "No videos?",
          label: "See our Video production + marketing offer.",
          href: "/en/services/video-production",
        },
      },
      {
        heading: "What you see every month",
        paragraphs: [
          "You get a report you can read in five minutes. How much was spent, how many results came in, what each result cost, what we're changing next month and why. No twenty-tab dashboard nobody opens.",
          "The ad account stays in your company's name and you keep full ownership of it. We work inside it as partners, with the access we need and nothing more. If we stop working together, you lose neither your history, your audiences nor your pixel.",
        ],
      },
      {
        heading: "The minimum budget to make it worthwhile",
        paragraphs: [
          "Our baseline: at least $20 a day in media budget, about $300 for a two-week campaign or $600 a month. Below that, a campaign takes so long to collect conversions that decisions get made on statistical noise. The minimum can vary with your lead goals — a high average order value changes everything — but it's the threshold below which we'll tell you plainly to invest elsewhere first: in your website, or your Google profile.",
          "That's exactly the kind of conclusion the free consultation is for, before you commit to anything.",
        ],
        link: {
          before: "Run the numbers with your own figures:",
          label: "our Meta budget calculator.",
          href: "/en/meta-budget-calculator",
        },
      },
    ],
    closing:
      "Book a free consultation: tell us about your business and your goals, and we'll explain how we would work, with no commitment.",
  },
  {
    slug: "website-design",
    frSlug: "creation-site-web",
    tier: "appui",
    nav: "Website design",
    h1: `Small business websites for ${price(web)}`,
    metaTitle: `Small business website in Montréal: ${price(web)}, ready in ${jours} days`,
    metaDescription: `Small business website in Montréal: ${price(web)} flat, ready ${jours} business days after your answers, maintenance from ${price(entretien)}/month. What's included and what isn't.`,
    promise:
      "A site that loads fast, reads well on a phone and makes people want to call. You see a first version before you pay anything.",
    forWhom:
      "Businesses with no website, or with a site abandoned years ago that nobody knows how to edit anymore.",
    deliverables: [
      "A first version of your site, before any payment",
      "A 3 to 6 page site, written and built from your real information",
      "Copywriting based on your answers to our forms",
      "Designed for phones first, then tablets and desktops",
      "Google Business Profile created or cleaned up, linked to the site",
      "A working contact form that lands in your inbox",
      "Launch, hosting and security certificate setup, access handed over",
    ],
    measure: [
      `The first version is ready ${jours} business days after we receive your answers`,
      "It scores above 90 for mobile performance",
      "Requests land in your inbox, not in a dashboard",
    ],
    excluded: [
      "An online store with payments, cart and inventory management",
      "A custom booking or appointment system",
      "Professional photo shoots and video production",
      "Hosting, domain name and any site-specific service fees, paid directly by you",
      "Writing dozens of SEO content pages — that's a separate mandate",
    ],
    price: `${price(web)} flat. Optional maintenance from ${price(entretien)} a month (rate varies with certain criteria). Hosting and site-specific fees are yours.`,
    intro: [
      `A ${price(web)} website for a business raises an eyebrow. That's normal: the same thing is commonly billed between $3,000 and $8,000 in Montréal. This page explains exactly what you get for that price, what you don't, and why the price is possible without a rushed result.`,
      "The offer exists because we meet too many businesses with no website at all. Not because they don't want one: because the first quote they got was $5,000 and the project died there. Meanwhile, their customers search their name on Google and land on an incomplete Facebook page.",
    ],
    sections: [
      {
        heading: "What you get",
        list: [
          { term: "Three to six pages", text: "Home, services, about, contact, plus one or two pages depending on your trade." },
          { term: "A first version before you pay", text: "You answer two short forms and we prepare a first version of your site. You decide once you see it." },
          { term: "The copy, written", text: "Your answers to the two forms are enough, or a 15-minute call if you'd rather talk. We write, you correct, we adjust once." },
          { term: "Phone first", text: "More than half of your visitors will be on mobile. The site is designed at 390 pixels wide, then widened." },
          { term: "Your Google profile", text: "Created or cleaned up, right categories, current hours, linked to the site. It's often what pays off fastest." },
          { term: "A form that works", text: "Requests arrive in your inbox, tested before launch." },
          { term: "Access", text: "The domain and the site are in your name. If you leave, they leave with you." },
        ],
      },
      {
        heading: `Why ${jours} days is enough`,
        paragraphs: [
          "Because the calendar isn't filled with back-and-forth. The usual delay on a web project doesn't come from building it: it comes from three-week waits between sending a mockup and hearing back from the client, multiplied by four rounds of revisions.",
          `Here, the process is fixed. You choose the offer and answer a two-minute form about your business. You then get an email link to a second form, about ten minutes long and mostly one-click choices; if you'd rather talk, we fill it in together on a 15-minute call. Once we have your answers, your site is ready in ${jours} business days. You see the first version, send us all your corrections at once, approve, pay the ${price(web)}, and the site goes live.`,
          "One round of revisions is included, and it's enough in the vast majority of cases because you're looking at the real site, not a drawing.",
        ],
      },
      {
        heading: `What maintenance covers, from ${price(entretien)} a month`,
        list: [
          { text: "Security certificate monitoring" },
          { text: "Domain renewal reminders" },
          { text: "Technical updates and security fixes" },
          { text: "Automatic backups, with restoration included if something breaks" },
          { text: "Small changes: opening hours, prices, contact details, adding a service" },
          { text: "Uptime monitoring" },
        ],
        paragraphs: [
          `The base rate is ${price(entretien)} a month. It can go up depending on the size of your business, the traffic to your site, the number of pages and how often you ask for changes. You know the exact amount before you commit.`,
          `Hosting, domain name and any service tied to the site itself are paid by you, directly to the providers. The ${price(web)} covers the design, writing, building the site and setting up the hosting.`,
          "Maintenance is optional. You can manage the site yourself: we hand over the files and access. Most clients would rather not think about it, and that's exactly what this amount buys.",
        ],
      },
      {
        heading: "What it isn't",
        paragraphs: [
          "It isn't an online store. As soon as there's a cart, payments, inventory and taxes to calculate, it becomes a different project and budget, and we'll tell you before we start.",
          "It isn't a custom site with a brand identity created from scratch, a built-in booking system and forty pages of content. If that's what you need, a traditional agency will do it better, and we'd rather tell you than deliver a compromise.",
          "It's a clean, fast, current and credible site, live this week rather than next year. For a business with nothing online, that's the difference between existing and not existing.",
        ],
      },
    ],
    closing: `Book a free call and we'll go through the ${price(web)} offer with you. The order form is in French; we're happy to fill it in together.`,
  },
  {
    slug: "social-media-management",
    frSlug: "gestion-reseaux-sociaux",
    tier: "appui",
    nav: "Social media management",
    h1: "Instagram and TikTok content management in Montréal",
    metaTitle: "Social media management in Montréal: Instagram, TikTok",
    metaDescription: `Editorial line, calendar, posting and management of your Instagram, Facebook and TikTok pages, from ${price(tarifsReseaux.grille.lignes[0].prix[0])} a month, for Greater Montréal businesses.`,
    promise:
      "An editorial line you keep up over time, your videos and photos posted regularly, and a presence that doesn't stop after three weeks.",
    forWhom:
      "Professionals and shops whose customers look them up online before calling: lawyers, clinics, restaurants, service businesses.",
    deliverables: [
      "A written editorial line: who we talk to, about what, in what tone",
      "Monthly calendar approved in advance, no surprises",
      "Captions written and optimized for search",
      "Scheduling and posting on Instagram, Facebook and TikTok",
      "With full management: replies to comments and messages, and page management",
    ],
    measure: [
      "Consistency: the number of posts planned is the number of posts made",
      "Reach among non-followers, which shows whether content gets out of your bubble",
      "Direct messages and requests coming from social media",
    ],
    excluded: [
      "Bought growth: no paid followers, no follow-for-follow",
      "Managing LinkedIn, X or Pinterest",
      "Shooting and editing videos: see our Video production + marketing offer",
      "Follower count promises — nobody can honestly guarantee them",
    ],
    price: `From ${price(tarifsReseaux.grille.lignes[0].prix[0])} a month.`,
    intro: [
      "Organic content isn't there to look nice. It does two very concrete things: it reassures the person checking your profile before calling you, and it supplies the videos your ads can use later.",
      "It's also the lever most often abandoned, because it takes consistency more than talent. Three enthusiastic posts in January and nothing until May is worse than nothing: a visitor who lands on a dormant profile draws conclusions about the business.",
    ],
    sections: [
      {
        heading: "We start with questions, not ideas",
        paragraphs: [
          "The editorial line doesn't come out of a brainstorm. It comes from what your customers already ask you: the questions asked on the phone, repeated in consultations, coming back in quote requests.",
          "Each of those questions is a video. It has the advantage of being a real question, so it interests someone, and it attracts exactly the people who have that problem — your future customers. It's the method used for the Barry Avocat law firm: the videos answer questions actually asked in immigration consultations.",
        ],
      },
      {
        heading: "Your content, posted consistently",
        paragraphs: [
          "The content is provided by you: your videos and photos, shot on your phone or by a professional. We write the captions, optimize them for search, then schedule and post.",
          "Consistency matters more than camera quality. A rhythm kept week after week is what makes an account recognizable in a feed.",
        ],
        link: {
          before: "Nothing to post?",
          label: "See our Video production + marketing offer.",
          href: "/en/services/video-production",
        },
      },
      {
        heading: "Instagram, Facebook and TikTok, not everywhere at once",
        paragraphs: [
          "We work on three platforms at most, and the same videos are used everywhere, with adjusted lengths. Being on six networks with lukewarm content is less useful than being solid on two or three.",
          "With full management, comments and messages aren't left unanswered: we reply, and pass on to you any direct message that looks like a service request.",
        ],
      },
      {
        heading: "What we won't promise",
        paragraphs: [
          "No follower counts. No guaranteed viral video. Those who promise these numbers either buy followers or quote an average that means nothing for your industry.",
          "What we commit to is consistency and a steady quality of format. That's what produces results over six months, and it's measurable from the first month.",
        ],
      },
    ],
    closing:
      "Book a free consultation: tell us about your business, and we'll explain how social media management works, with no commitment.",
  },
  {
    slug: "video-production",
    frSlug: "tournage-video-marketing",
    tier: "appui",
    nav: "Video production + marketing",
    h1: "Video production + marketing for Montréal businesses",
    metaTitle: "Video production + marketing for Greater Montréal businesses",
    metaDescription: `Our partner videographer shoots your videos and photos on site in Greater Montréal, then we post them or turn them into Meta ads. Packages from ${price(tarifsTournage.grille.lignes[1].prix[0])}.`,
    promise:
      "Our partner videographer shoots your videos and photos, then we put them to work: on your social accounts, in Meta ads, or both.",
    forWhom:
      "Businesses with no videos to post or advertise, who want a single mandate, from the shoot to the results.",
    deliverables: [
      "Strategy call and content planning: angles, messages, locations",
      "On-site shoot by our partner videographer, videos and photos",
      "Editing in vertical format",
      "Posting, page management or a Meta ad campaign, depending on the package",
      "Follow-up and report",
    ],
    measure: [
      "The planned videos are shot, edited and delivered",
      "With posting: consistency kept all month",
      "With Meta ads: cost per result",
    ],
    excluded: [
      "The ad budget, paid directly to Meta",
      "Studio-style production, with actors and sets",
    ],
    price: `From ${price(tarifsTournage.grille.lignes[1].prix[0])}.`,
    intro: [
      "No content, no results. Our partner videographer shoots your videos and photos in your shop or office, then we put them to work: posting on your social accounts, full page management, a Meta ad campaign, or all of it together. One mandate, one team.",
    ],
    sections: [
      {
        heading: "How it works",
        ordered: true,
        list: [
          { term: "Strategy call", text: "your goals, your customers and what your videos need to achieve." },
          { term: "Content planning", text: "angles, messages and shooting locations." },
          { term: "On-site shoot", text: "videos and photos, in your shop or office." },
          { term: "Editing", text: "in vertical format, ready for Instagram, Facebook, TikTok and Meta ads." },
          { term: "Putting it to work", text: "posting, page management or launching the campaign, depending on the package." },
          { term: "Follow-up and report", text: "what was posted or spent, and what it produced." },
        ],
      },
    ],
    closing:
      "Book a free consultation: tell us about your business and your goals, and we'll suggest the package that fits.",
  },
  {
    slug: "local-seo",
    frSlug: "seo-local",
    tier: "appui",
    nav: "Local SEO",
    h1: "Local SEO in Montréal for businesses and professionals",
    metaTitle: "Local SEO in Montréal and Laval for small businesses",
    metaDescription:
      "Local SEO for Montréal and Laval businesses: Google Business Profile, technical foundations and service pages that answer what people actually search for.",
    promise:
      "Show up when someone nearby searches for exactly what you sell, without paying for every click.",
    forWhom:
      "Businesses with a local customer base: those whose customers type a city or neighbourhood name into their search.",
    deliverables: [
      "Complete Google Business Profile: categories, services, area, photos, Q&A",
      "Technical review of the site: speed, heading structure, structured data, mobile",
      "One page per service and main area, written for real searches",
      "Consistent name, address and phone number across the directories that matter",
      "Ranking tracking on the phrases that bring in customers",
    ],
    measure: [
      "Calls and direction requests from your Google profile",
      "Rankings on the targeted local phrases, not on words nobody searches",
      "Unpaid search traffic to your service pages",
    ],
    excluded: [
      "Buying backlinks, which ends up costing you a penalty",
      "First-place guarantees: nobody controls Google's algorithm",
      "National or international SEO, outside our field",
    ],
    price: "By quote. Often included in a broader mandate.",
    intro: [
      "Local SEO is the lever that keeps producing when you stop paying. It's slower than advertising and needs clean foundations, and that's exactly why it's still within reach: most of your competitors don't bother with it.",
      "For a Greater Montréal business, the battle isn't fought on broad phrases. It's fought on searches made with immediate intent, often from a phone, with a neighbourhood or city name in them.",
    ],
    sections: [
      {
        heading: "Your Google profile before your website",
        paragraphs: [
          "On a local search, the map box is the first thing a mobile user sees. Appearing there depends first on your Google Business Profile, not your website.",
          "A profile that works is a complete one: the right main category, services listed one by one, the area served, recent photos, exact hours including holidays, and the FAQ filled in. It takes a few hours and is often the single step that produces the fastest result of a whole mandate.",
        ],
      },
      {
        heading: "Technical foundations",
        paragraphs: [
          "Google favours pages that load quickly on a phone over a cellular network. A heavy site, badly organized or without a coherent heading structure starts with a handicap that content can't fully make up.",
          "The technical review covers loading speed and display stability, heading hierarchy, structured data describing your business and services, unique title and description tags for each page, and no orphan or duplicate pages.",
        ],
      },
      {
        heading: "One page per intent",
        paragraphs: [
          "A “Services” page listing seven offerings in one paragraph each ranks for none of them. The fix is to write a full page per service, and when the volume justifies it, per area: the service, concrete cases, prices or ranges, common questions, and an obvious way to get in touch.",
          "Those pages have a second, often underestimated effect: they lower your ad costs. An ad that sends people to a specific page converts better than one that sends them to the home page, and both Meta and Google reward that relevance.",
        ],
      },
      {
        heading: "How long it takes",
        paragraphs: [
          "Your Google profile can move within two to four weeks. Service pages generally take three to six months to settle in the results, longer in a competitive field like law or renovation in Montréal.",
          "That's why we rarely recommend starting with SEO alone. The combination that works for a small business: Meta ads bring customers in right away, and local SEO reduces your reliance on that budget over the months.",
        ],
      },
    ],
    closing:
      "Book a free consultation: tell us about your business and your industry, and we'll prepare a quote.",
  },
];

export const servicesEnBySlug = Object.fromEntries(servicesEn.map((s) => [s.slug, s]));
export const mainServiceEn = servicesEn.find((s) => s.tier === "principal")!;
export const supportServicesEn = servicesEn.filter((s) => s.tier === "appui");

export const servicesPageEn = {
  h1: "Meta ads at the centre, four services around them",
  metaTitle: "Meta advertising in Montréal — Alpha Marketing services",
  metaDescription:
    "Meta ads for Greater Montréal businesses, four services that make them more profitable, and two AI agents: B2B prospecting and a 24/7 receptionist.",
  intro:
    "Our core service is managing Meta ad campaigns: that's where we spend our days, and it's what produces results in weeks rather than months. Around it, four services you can take alone or with advertising, each making every dollar invested more profitable. Alongside, the studio builds two AI agents: one finds new customers, the other answers the people who write to you or call you.",
  mainLabel: "Our core service",
  supportLabel: "Supporting services",
  supportIntro:
    "Each one can be taken alone or with advertising, and each one fixes a problem that drives up your cost per customer: a landing page that doesn't convert, a dormant social profile that prospects check before calling, not enough videos to feed your ads, no presence in local search leaving you dependent on ad spend.",
  pricingNote: `${taxNote} The ad budget is never included: you pay it directly to Meta. Local SEO and custom mandates get a written quote before any commitment.`,
  badge: "Core service",
  forWhom: "Who it's for",
  priceLabel: "Price",
  fullPage: "Full page:",
  deliver: "What we deliver",
  measure: "How we measure",
  notCovered: "What it doesn't cover",
};

/** Petit libellé du bas des cartes de services, sur l'accueil. */
export const serviceCardMetaEn: Record<string, string> = {
  "social-media-management": "Instagram, Facebook and TikTok",
  "video-production": "Videos and photos shot on site",
  "website-design": `${price(web)} flat, ready in ${jours} days`,
  "local-seo": "Montréal, Laval and the North Shore",
};

// ---------------------------------------------------------------------------
// Tarifs (mêmes montants que content/tarifs.ts)
// ---------------------------------------------------------------------------

const lignes = <T extends { prix: readonly number[] }>(l: readonly T[]) => l.map((x) => [...x.prix]);

const pMeta = lignes(tarifsMeta.grille.lignes);
const pReseaux = lignes(tarifsReseaux.grille.lignes);
const pTournage = lignes(tarifsTournage.grille.lignes);

export const tarifsMetaEn = {
  titre: "Pricing",
  intro:
    "Management fees. The ad budget isn't included: you pay it directly to Meta, on top of these fees. For how much ad budget to plan,",
  renvoi: { texte: "see the minimum budget section", ancre: "the-minimum-budget-to-make-it-worthwhile" },
  grille: {
    legende: "Meta ad management fees, by plan and lead handling",
    entete: "Plan",
    colonnes: ["You handle your leads", "With lead handling by our AI agent"],
    lignes: [
      { nom: "Ongoing monthly management", court: "Ongoing", prix: pMeta[0], suffixe: "/month" },
      { nom: "One-month campaign", court: "1 month", prix: pMeta[1] },
      { nom: "Two-week test campaign", court: "2-week test", prix: pMeta[2] },
      { nom: "One-week test campaign", court: "1-week test", prix: pMeta[3] },
    ],
  } satisfies Grille,
  optionIa: {
    titre: "Option: lead handling by our AI agent",
    points: [
      "It's only for lead campaigns: Meta instant forms and quote requests. It's optional, and choosing it changes the price (right-hand column).",
      "Without the option, every new lead is sent to you automatically, by email or in a Google Sheets file, as soon as it comes in. You contact it yourself: those are the left-hand column prices.",
      "With the option, our AI agent receives each lead within seconds, sends the first reply and follows up with leads who don't answer, by email and by text when the lead leaves a phone number, in English or French. You approve every message before launch.",
      `One-time setup fee of ${price(250)} the first time, waived with a commitment of 3 months or more.`,
      "Text message fees are included up to 300 leads a month. Beyond that, third-party messaging fees are billed at cost.",
    ],
  },
  publication: {
    titre: "Meta ads + posting on your social accounts",
    intro: "Your content, posted on your accounts and used in your campaign. Price per month.",
    forfaits: tarifsMeta.publication.forfaits.map((f, i) => ({
      nom: ["Starter", "Essential", "Growth", "Performance"][i],
      volume: `${[5, 10, 15, 20][i]} posts`,
      prix: f.prix,
      badge: "badge" in f && f.badge ? "Recommended" : undefined,
    })),
    note: "A post can be an image, a video or a carousel. Ad budget extra.",
  },
  soumission: "Large ad budget or custom structure: we'll prepare a quote.",
};

export const tarifsReseauxEn = {
  titre: "Pricing",
  grille: {
    legende: "Monthly social media management packages, by number of posts",
    entete: "Package per month",
    colonnes: ["5 posts", "10 posts", "15 posts", "20 posts"],
    lignes: [
      { nom: "Posting", court: "Posting", prix: pReseaux[0] },
      { nom: "Full management (Instagram, Facebook, TikTok)", court: "Full management", prix: pReseaux[1] },
    ],
  } satisfies Grille,
  unite: "Price per month",
  notes: [
    "A post can be an image, a video or a carousel.",
    "Posting: captions written and optimized for search, scheduling and posting.",
    "Full management: everything in Posting, plus replies to comments and messages, and managing your pages during the month.",
  ],
  lien: {
    avant: "The content is provided by you. Need us to shoot it?",
    texte: "See our Video production + marketing offer.",
    href: "/en/services/video-production",
  },
};

export const tarifsTournageEn = {
  titre: "Pricing",
  photos: "Every shoot includes as many photos as videos.",
  grille: {
    legende: "Video production + marketing packages, by number of videos shot",
    entete: "Package",
    colonnes: [
      "5 videos (photos included)",
      "10 videos (photos included)",
      "15 videos (photos included)",
      "20 videos (photos included)",
    ],
    lignes: [
      { nom: "Shoot + Meta ads (1 month)", court: "Meta ads", prix: pTournage[0] },
      { nom: "Shoot + posting", court: "Posting", prix: pTournage[1] },
      { nom: "Shoot + social media management (1 month)", court: "Management", prix: pTournage[2] },
      { nom: "Shoot + management + Meta ads (1 month)", court: "Management + ads", badge: "Most complete", prix: pTournage[3] },
      { nom: "Shoot + posting + Meta ads (1 month)", court: "Posting + ads", prix: pTournage[4] },
    ],
  } satisfies Grille,
  comprendTitre: "What each package includes",
  comprend: [
    { terme: "Shoot", texte: "on-site shoot and editing in vertical format, videos and photos." },
    {
      terme: "Meta ads",
      texte:
        "ad account setup or rebuild, Meta pixel and Conversions API, ongoing audience testing, report with cost per result.",
    },
    { terme: "Posting", texte: "captions, SEO, scheduling and posting on Instagram, Facebook or TikTok." },
    {
      terme: "Social media management",
      texte: "everything in Posting, plus replies to comments and messages and page management during the month.",
    },
  ],
  notes: [
    "For packages with Meta ads, the ad budget isn't included: you pay it directly to Meta, on top of these fees.",
    "Ongoing mandate over several months: by quote.",
    `Two-week Meta campaign, with 5 or 10 videos: Shoot + Meta ads ${price(2300)} / ${price(3150)} · Shoot + posting + Meta ads ${price(2649)} / ${price(3749)}.`,
    `Optional lead handling by our AI agent, for packages with Meta ads and lead campaigns only: ${price(150)} more for a two-week campaign, or ${price(250)} more for a one-month campaign, plus a one-time ${price(250)} setup fee, waived with a commitment of 3 months or more.`,
  ],
};

// ---------------------------------------------------------------------------
// À propos
// ---------------------------------------------------------------------------

export const aboutEn = {
  metaTitle: "About — Ibrahima Sory Barry, founder of the studio",
  metaDescription:
    "Ibrahima Sory Barry, founder of Alpha Marketing Studio in Montréal. Meta certified, HEC Montréal student and head of marketing at Barry Avocat law firm.",
  h1: "We build your campaigns ourselves",
  lead:
    "Alpha Marketing Studio is a digital acquisition studio in Montréal. You deal directly with the studio doing the work, from the first call to the monthly report.",
  founderTitle: "Founder and paid acquisition strategist",
  photoAlt: "Ibrahima Sory Barry, founder of Alpha Marketing Studio, in a blazer and turtleneck",
  story: {
    heading: "Why this studio exists",
    paragraphs: [
      "Ibrahima Sory Barry launched Alpha Marketing Studio in June 2024, after about three years doing digital advertising from the inside, for a law firm and for businesses in Greater Montréal. What he took from those years fits in one sentence: most owners know how much they spend on advertising, very few know how many customers it brought them.",
      "That's why every mandate starts the same way: tracking every lead, from first contact to signed customer, in a sheet you can open yourself. Meta lead generation campaigns are the heart of the studio; websites, video and AI agents come next, when they help those campaigns pay off.",
      "He is certified by Meta in social media management and marketing, and studies marketing management at HEC Montréal. Both serve the same purpose: knowing what the platform actually does with your budget, and being able to explain it plainly to someone with a business to run.",
      "Alongside the studio, he is head of marketing at Barry Avocat, a Montréal firm practising immigration and business law. He has been there since the firm was founded: strategy, social media, content creation, video production and building its online presence. It's a mandate that demands keeping a pace for years, not three weeks — and it shaped the way we work.",
      "That firm also set our standard on substance: making a complicated subject accessible, with clear information rather than a sales pitch. That applies to immigration law as much as to Meta advertising.",
    ],
  },
  difference: {
    heading: "What a big agency does differently",
    paragraphs: [
      "At an agency, a small business's $1,500-a-month budget doesn't land on the best strategist's desk. It goes to an account manager, who relays your questions to someone you'll never meet. Part of what you pay keeps that chain running.",
      "Here there's no chain. The studio that builds your ad account is also the one answering your emails and walking you through your report. When something isn't working, you know the day we see it.",
      "The honest trade-off: we take on a limited number of mandates at a time, and we sometimes turn work down. A thirty-person agency will never tell you no.",
    ],
  },
  principles: {
    heading: "How we work",
    items: [
      {
        title: "Your accounts belong to you",
        body:
          "Ad account, Business Manager, domain name, Google profile: everything is created in your company's name, with your email as admin. We access them as partners. If we stop working together, you lose nothing.",
      },
      {
        title: "A report you can read",
        body:
          "Every month: what was spent, what it brought in, what we're changing and why. You have access to the same dashboards we do, at all times, without having to ask.",
      },
      {
        title: "Month to month, or long term if you prefer",
        body:
          "By default, mandates run month to month, with thirty days' notice on either side: if the results aren't there, you don't need our permission to stop. A long-term contract is still possible; price and terms are discussed with you.",
      },
      {
        title: "We tell you when it's not for us",
        body:
          "Complex online stores, Google Ads campaigns, rebranding: not our field. We'd rather point you to someone better placed than deliver a compromise you'd pay for anyway.",
      },
    ],
  },
  facts: [
    { label: "Studio founded in", value: String(site.founder.foundedYear) },
    { label: "Certification", value: "Meta — social media and marketing" },
    { label: "Education", value: "Marketing management, HEC Montréal" },
    { label: "Also", value: "Head of marketing at Barry Avocat" },
    { label: "Based in", value: "Montréal, Québec" },
    { label: "Working languages", value: "French and English" },
  ],
  cta: {
    heading: "Shall we talk?",
    body:
      "A free consultation is the simplest way to see whether we're a good fit. You tell us about your business and your goals, we explain what we would do for you, and then you decide.",
    primary: "Book a call",
    secondary: "Email us directly",
  },
};

// ---------------------------------------------------------------------------
// Réservation et contact
// ---------------------------------------------------------------------------

export const bookingEn = {
  metaTitle: "Free consultation — Alpha Marketing Studio, Montréal",
  metaDescription:
    "Book a free consultation: Meta ads, website, social media or an AI agent. Tell us about your goals and we'll walk you through your options. No commitment.",
  h1: "Book a free consultation",
  lead:
    "Pick a time that suits you in the calendar. Tell us about your business and your goals — advertising, website, social media or automating your customer service — and we'll explain how we would work, at what price and where to start. Calls can be in English or French.",
  during: {
    title: "What we do on the call",
    items: [
      "You tell us what you sell, to whom, and what you want to achieve.",
      "We walk you through the services that fit your needs, and what they cost.",
      "We tell you where we would start, and on what timeline.",
      "If we're not the right studio for what you need, we tell you then and there.",
    ],
  },
  prepare: {
    title: "What to have handy",
    items: [
      "Your business name and industry.",
      "Your goals for the coming months: more calls, quote requests, bookings or sales.",
      "A rough idea of the budget you want to put into advertising.",
    ],
  },
  notThis: {
    title: "What it isn't",
    body: "It isn't a forty-minute presentation followed by sales calls. If you leave with a clear idea of your options and nothing else, the call was still worth it.",
  },
  altTitle: "Prefer to write?",
  altBody:
    "Email us with the same information and we'll reply within 2 business days. The call is mostly for those who'd rather talk.",
  altCta: "Contact us",
  hours: "Monday to Friday, 9 a.m. to 6 p.m. (ET). English and French.",
};

export const contactEn = {
  metaTitle: "Contact us — Alpha Marketing Studio, Montréal agency",
  metaDescription:
    "Write, call or text us: Meta ads, a $500 website, social media, local SEO or AI agents for Québec businesses. Reply within 2 business days, no commitment.",
  h1: "Let's talk about your business",
  lead:
    "Tell us in a few lines what you sell, to whom, and what you want to fix: advertising, website, social media, video or an AI agent. We reply within 2 business days, with specific questions or a call proposal.",
  emailTitle: "Email",
  emailBody: "The simplest way. Write in English or French; a few lines are enough.",
  phoneTitle: "Call or text",
  phoneBody: "Our business line takes calls and text messages.",
  bookTitle: "Prefer to talk?",
  bookBody: "Pick a slot in the calendar and we'll talk it through.",
  bookCta: "Book a consultation",
  whereTitle: "Where we are",
  where: "Montréal, Québec",
  whereNote: "Serving Montréal, Laval, Longueuil and the North Shore. Meetings in person or by video call.",
  responseTitle: "Response time",
  response: "2 business days",
  hours: "Monday to Friday, 9 a.m. to 6 p.m. (ET)",
  languagesTitle: "Languages",
  languages: "English and French",
  socialTitle: "On social media",
  privacy:
    "Your details are only used to answer your request. They are never sold or used to sign you up for anything without your consent.",
  privacyLink: "Privacy policy (in French)",
};
