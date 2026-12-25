/**
 * ALL images used on the site live here.
 *
 * Entries built with ph() are still placeholders from placehold.co.
 * To use a real image:
 *   1. Put the file in /public/images (e.g. /public/images/hero.jpg)
 *   2. Replace the value below with its path, e.g. "/images/hero.jpg"
 * Keep roughly the same aspect ratio as the placeholder size noted next to it.
 */

/** Builds a placehold.co PNG URL: dark background, orange text. */
function ph(width: number, height: number, label: string, bg = "2b2f33", fg = "f5a23a") {
  return `https://placehold.co/${width}x${height}/${bg}/${fg}/png?text=${encodeURIComponent(label)}`;
}

export const images = {
  brand: {
    /** Header, footer and Vision 2030 logo (transparent PNG). Update width/height if you swap the file. */
    logo: { src: "/images/logo.png", width: 1108, height: 628 },
    /** Vision 2030 official logo (white). ~300x200 */
    vision2030Logo: { src: "/images/vision-2030.png", width: 233, height: 171 },
  },

  /** Hero background video (autoplay, muted, loop) + poster frame shown while it loads. */
  hero: {
    video: "/videos/hero.mp4",
    poster: "/images/hero-poster.jpg",
  },

  about: {
    /** Three staggered images on the right, left to right. */
    gallery: [
      "/images/about-exhibition.jpg", // exhibition stand
      "/images/about-interior.jpg", // interior
      "/images/about-worker.jpg", // worker in vest
    ],
  },

  /** "Our Services" cards, left to right. Same files and order as the About gallery. */
  services: [
    "/images/about-exhibition.jpg",
    "/images/about-interior.jpg",
    "/images/about-worker.jpg",
  ],

  /** "Our Comprehensive Solutions" cards, same order as the dictionary.
   *  `position` picks which part of a tall photo stays visible in the card. */
  solutions: [
    { src: "/images/solutions/branded-pillars.jpg", position: "center" }, // International Event Planning
    { src: "/images/solutions/event-lounge-hall.jpg", position: "center" }, // Seminars and Workshops
    { src: "/images/solutions/ksu-exhibition-booth.jpg", position: "center" }, // Exhibitions and Conferences
    { src: "/images/solutions/pioneer-booth.jpg", position: "center 45%" }, // By Zad Al Tiyjan
    { src: "/images/solutions/stand-build-on-site.jpg", position: "center 62%" }, // Stand Production
    { src: "/images/solutions/tower-model.jpg", position: "center 65%" }, // Event Openings
    { src: "/images/solutions/dreambox-led-booth.jpg", position: "center 55%" }, // LED Screen Rentals
    { src: "/images/solutions/medica-booth-angle.jpg", position: "center 42%" }, // AV System
    { src: "/images/solutions/medica-booth-front.jpg", position: "center 48%" }, // Hospitality
    { src: "/images/solutions/esports-entrance.jpg", position: "center 45%" }, // Group Activities
    { src: "/images/solutions/structure-build.jpg", position: "center" }, // Theatres
    { src: "/images/solutions/omg-booth.jpg", position: "center 80%" }, // Event Management
  ],

  /** Banner at the top of the service detail pages. */
  serviceBanner: "/images/about-worker.jpg",

  /** About page: picture beside "Our Message". */
  aboutMessage: { src: "/images/about-message.png", width: 1280, height: 720 },

  /** Projects page: banner photo (shown darkened) and gallery (files in public/images/projects). */
  projects: {
    banner: "/images/about-interior.jpg",
    gallery: Array.from({ length: 81 }, (_, i) => `/images/projects/${String(i + 1).padStart(3, "0")}.jpg`),
  },

  /** Home Foundation galleries, one list per tab. */
  homeFoundation: {
    bedrooms: Array.from({ length: 9 }, (_, i) => `/images/bedrooms/bedroom-${i + 1}.jpg`),
    wardrobes: [
      "jpg", "jpg", "jpg", "webp", "webp", "webp", "webp", "jpg", "jpg", "webp", "webp", "webp",
    ].map((type, i) => `/images/wardrobes/wardrobe-${i + 1}.${type}`),
    livingRoom: Array.from({ length: 11 }, (_, i) => `/images/living-room/living-room-${i + 1}.jpg`),
    guestCouncil: Array.from({ length: 6 }, (_, i) => `/images/guest-council/guest-council-${i + 1}.jpg`),
    woodwork: Array.from({ length: 10 }, (_, i) => `/images/woodwork/woodwork-${i + 1}.${i === 8 ? "webp" : "jpg"}`),
    woodenDoors: Array.from({ length: 9 }, (_, i) => `/images/wooden-doors/wooden-door-${i + 1}.jpg`),
  },

  /** "Why Choose Us" section background (shown darkened). ~1920x1200 */
  whyChooseUsBackground: ph(1920, 1200, "Why Choose Us Background", "444444", "777777"),

  /** Vision 2030 section background (flag), shown with a dark green overlay. ~1920x900 */
  vision2030Background: ph(1920, 900, "Vision 2030 Background", "0f3b27", "2f6b4f"),

  /** International Event Planning page. */
  internationalEvents: {
    gallery: [
      "/images/solutions/event-lounge-hall.jpg",
      "/images/solutions/ksu-exhibition-booth.jpg",
      "/images/solutions/branded-pillars.jpg",
      "/images/solutions/esports-entrance.jpg",
    ],
    projects: [
      "/images/solutions/pioneer-booth.jpg",
      "/images/solutions/omg-booth.jpg",
      "/images/solutions/medica-booth-front.jpg",
      "/images/solutions/dreambox-led-booth.jpg",
      "/images/solutions/medica-booth-angle.jpg",
      "/images/solutions/tower-model.jpg",
    ],
  },

  /** Seminar and Workshop page. */
  seminars: {
    gallery: [
      "/images/solutions/event-lounge-hall.jpg",
      "/images/solutions/branded-pillars.jpg",
      "/images/solutions/omg-booth.jpg",
      "/images/solutions/medica-booth-front.jpg",
    ],
    projects: [
      "/images/solutions/ksu-exhibition-booth.jpg",
      "/images/solutions/pioneer-booth.jpg",
      "/images/solutions/dreambox-led-booth.jpg",
      "/images/solutions/medica-booth-angle.jpg",
    ],
  },

  /** Exhibition and Conference page. */
  exhibitionConferences: {
    gallery: [
      "/images/about-exhibition.jpg",
      "/images/solutions/ksu-exhibition-booth.jpg",
      "/images/solutions/pioneer-booth.jpg",
      "/images/solutions/omg-booth.jpg",
    ],
    projects: [
      "/images/solutions/medica-booth-front.jpg",
      "/images/solutions/medica-booth-angle.jpg",
      "/images/solutions/dreambox-led-booth.jpg",
      "/images/solutions/stand-build-on-site.jpg",
      "/images/solutions/structure-build.jpg",
      "/images/solutions/branded-pillars.jpg",
    ],
  },

  /** Stand Industry and Booth Production page. */
  standProduction: {
    gallery: [
      "/images/solutions/pioneer-booth.jpg",
      "/images/solutions/medica-booth-front.jpg",
      "/images/solutions/ksu-exhibition-booth.jpg",
      "/images/solutions/dreambox-led-booth.jpg",
    ],
    projects: [
      "/images/solutions/omg-booth.jpg",
      "/images/solutions/medica-booth-angle.jpg",
      "/images/solutions/stand-build-on-site.jpg",
      "/images/solutions/structure-build.jpg",
      "/images/solutions/branded-pillars.jpg",
      "/images/solutions/esports-entrance.jpg",
    ],
  },

  /** Creative Ideas for Event Openings page. */
  eventOpenings: {
    gallery: [
      "/images/solutions/esports-entrance.jpg",
      "/images/solutions/tower-model.jpg",
      "/images/solutions/branded-pillars.jpg",
      "/images/solutions/event-lounge-hall.jpg",
    ],
    projects: [
      "/images/solutions/ksu-exhibition-booth.jpg",
      "/images/solutions/omg-booth.jpg",
      "/images/solutions/medica-booth-front.jpg",
      "/images/solutions/dreambox-led-booth.jpg",
      "/images/solutions/pioneer-booth.jpg",
      "/images/solutions/medica-booth-angle.jpg",
    ],
  },

  /** LED Screen Rentals for Events page. */
  ledScreens: {
    gallery: [
      "/images/solutions/dreambox-led-booth.jpg",
      "/images/solutions/medica-booth-angle.jpg",
      "/images/solutions/medica-booth-front.jpg",
      "/images/solutions/esports-entrance.jpg",
    ],
    projects: [
      "/images/solutions/pioneer-booth.jpg",
      "/images/solutions/ksu-exhibition-booth.jpg",
      "/images/solutions/omg-booth.jpg",
      "/images/solutions/branded-pillars.jpg",
      "/images/solutions/event-lounge-hall.jpg",
      "/images/solutions/tower-model.jpg",
    ],
  },

  /** AV System page. */
  avSystem: {
    gallery: [
      "/images/solutions/medica-booth-angle.jpg",
      "/images/solutions/dreambox-led-booth.jpg",
      "/images/solutions/medica-booth-front.jpg",
      "/images/solutions/esports-entrance.jpg",
    ],
    projects: [
      "/images/solutions/ksu-exhibition-booth.jpg",
      "/images/solutions/omg-booth.jpg",
      "/images/solutions/pioneer-booth.jpg",
      "/images/solutions/branded-pillars.jpg",
      "/images/solutions/event-lounge-hall.jpg",
      "/images/solutions/tower-model.jpg",
    ],
  },

  /** Hospitality page. */
  hospitality: {
    gallery: [
      "/images/solutions/event-lounge-hall.jpg",
      "/images/solutions/medica-booth-front.jpg",
      "/images/solutions/omg-booth.jpg",
      "/images/solutions/pioneer-booth.jpg",
    ],
    projects: [
      "/images/solutions/ksu-exhibition-booth.jpg",
      "/images/solutions/dreambox-led-booth.jpg",
      "/images/solutions/medica-booth-angle.jpg",
      "/images/solutions/branded-pillars.jpg",
      "/images/solutions/esports-entrance.jpg",
      "/images/solutions/tower-model.jpg",
    ],
  },

  /** Recreational group activities page. */
  groupActivities: {
    gallery: [
      "/images/solutions/esports-entrance.jpg",
      "/images/solutions/event-lounge-hall.jpg",
      "/images/solutions/branded-pillars.jpg",
      "/images/solutions/dreambox-led-booth.jpg",
    ],
    projects: [
      "/images/solutions/pioneer-booth.jpg",
      "/images/solutions/omg-booth.jpg",
      "/images/solutions/ksu-exhibition-booth.jpg",
      "/images/solutions/medica-booth-front.jpg",
      "/images/solutions/medica-booth-angle.jpg",
      "/images/solutions/tower-model.jpg",
    ],
  },

  /** Theatres page. */
  theatres: {
    gallery: [
      "/images/solutions/structure-build.jpg",
      "/images/solutions/stand-build-on-site.jpg",
      "/images/solutions/event-lounge-hall.jpg",
      "/images/solutions/esports-entrance.jpg",
    ],
    projects: [
      "/images/solutions/pioneer-booth.jpg",
      "/images/solutions/ksu-exhibition-booth.jpg",
      "/images/solutions/omg-booth.jpg",
      "/images/solutions/medica-booth-front.jpg",
      "/images/solutions/dreambox-led-booth.jpg",
      "/images/solutions/branded-pillars.jpg",
    ],
  },

  /** Event Management (solutions) page. */
  eventPlanning: {
    gallery: [
      "/images/solutions/event-lounge-hall.jpg",
      "/images/solutions/omg-booth.jpg",
      "/images/solutions/ksu-exhibition-booth.jpg",
      "/images/solutions/esports-entrance.jpg",
    ],
    projects: [
      "/images/solutions/pioneer-booth.jpg",
      "/images/solutions/medica-booth-angle.jpg",
      "/images/solutions/medica-booth-front.jpg",
      "/images/solutions/dreambox-led-booth.jpg",
      "/images/solutions/branded-pillars.jpg",
      "/images/solutions/tower-model.jpg",
    ],
  },

  /** "By Zad Al Tiyjan Company" (booth industry) page. */
  boothIndustry: {
    gallery: [
      "/images/solutions/pioneer-booth.jpg",
      "/images/solutions/medica-booth-angle.jpg",
      "/images/solutions/omg-booth.jpg",
      "/images/solutions/ksu-exhibition-booth.jpg",
    ],
    projects: [
      "/images/solutions/esports-entrance.jpg",
      "/images/solutions/medica-booth-front.jpg",
      "/images/solutions/dreambox-led-booth.jpg",
      "/images/solutions/branded-pillars.jpg",
      "/images/solutions/stand-build-on-site.jpg",
      "/images/solutions/structure-build.jpg",
    ],
  },
} as const;
