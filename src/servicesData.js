// All service content lives here. Each service gets its own page at #/services/<slug>.
//
// Images: put your photos in public/images/services/<slug>/ named 1.jpg, 2.jpg, 3.jpg
// (or change the paths below). Until a photo exists, the page shows a soft placeholder.

export const services = [
  {
    number: "01",
    slug: "event-management",
    title: "Wedding Planner & Corporate Events",
    description:
      "We plan, manage and execute memorable events, from corporate gatherings and award ceremonies to weddings, social celebrations, product launches and live entertainment.",
    offerings: [
      "Corporate gatherings",
      "Award ceremonies",
      "Weddings",
      "Social celebrations",
      "Product launches",
      "Live entertainment"
    ],
    images: ["/images/eventmimages/eventm02.png", "/images/eventmimages/eventm01.png", "/images/eventmimages/eventm03.png"]
  },
  {
    number: "02",
    slug: "advertising-brand-promotions",
    title: "Advertising & Brand Promotions",
    description:
      "Creative advertising solutions, outdoor advertising, hoardings, branding, promotional campaigns, retail promotions and brand visibility solutions.",
    offerings: [
      "Creative advertising solutions",
      "Outdoor advertising",
      "Hoardings",
      "Branding",
      "Promotional campaigns",
      "Retail promotions",
      "Brand visibility solutions"
    ],
    images: [
      "/images/advertising/adv01.png",
      "/images/advertising/adv02.png",
      "/images/advertising/adv04.png"
    ]
  },
  {
    number: "03",
    slug: "commercial-ads-media-production",
    title: "Commercial Ads & Media Production",
    description:
      "Conceptualization and production of TV commercials, digital advertisements, promotional videos, brand films, reels and corporate videos.",
    offerings: [
      "TV commercials",
      "Digital advertisements",
      "Promotional videos",
      "Brand films",
      "Reels",
      "Corporate videos"
    ],
    images: [
      "/images/media/media1.png",
      "/images/media/media2.png",
      "/images/media/media3.png"
    ]
  },
  {
    number: "04",
    slug: "anchoring-live-hosting",
    title: "Anchoring & Live Hosting",
    description:
      "Professional event anchoring and hosting for corporate events, weddings, award shows, exhibitions, cultural programs, launches and special occasions.",
    offerings: [
      "Corporate events",
      "Weddings",
      "Award shows",
      "Exhibitions",
      "Cultural programs",
      "Launches",
      "Special occasions"
    ],
    heroPosition: "center top",
    images: [
      "/images/anchoring/anc1.png",
      "/images/anchoring/anc2.png",
      "/images/anchoring/anc3.png"
    ]
  },
  {
    number: "05",
    slug: "exhibitions-brand-activations",
    title: "Exhibitions & Brand Activations",
    description:
      "Exhibition planning, stall branding, promotional activities, product displays, customer engagement and on-ground brand activation campaigns.",
    offerings: [
      "Exhibition planning",
      "Stall branding",
      "Promotional activities",
      "Product displays",
      "Customer engagement",
      "On-ground brand activation campaigns"
    ],
    images: [
      "/images/exhibition/ex01.png",
      "/images/exhibition/ex02.png",
      "/images/exhibition/ex03.png"
    ]
  }
];

export const whyUs = [
  "Creative Ideas & Strategic Thinking",
  "Professional Planning & Execution",
  "Strong Vendor & Production Network",
  "Brand-Focused Marketing Solutions",
  "Engaging Experiences & Memorable Events"
];

export const phoneNumbers = ["9584465000", "7828684007"];

export const servicePath = (slug) => `#/services/${slug}`;
