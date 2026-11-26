/**
 * The YouInSports Foundation page (`/foundation`): its words, the athlete it
 * features, the founder's note, and the photographs it shows.
 *
 * The facts here were supplied for the page and are set exactly as given:
 * Shraddha Kadu's sports and support, both quotes, and Roshan Ingole's title.
 * Nothing here should claim more than that. The Foundation helps where it can,
 * as opportunities and resources allow, and it doesn't promise funding to
 * every athlete. Don't add totals, counts or achievements that haven't been
 * confirmed.
 */

/** Ids of the page's sections, for the hero's buttons and in-page links. */
export const FOUNDATION_SECTIONS = {
  mission: "mission",
  support: "support",
  athletes: "athletes",
  impact: "impact",
  founder: "founder",
  belief: "belief",
  connect: "connect",
} as const;

export const FOUNDATION_HERO = {
  eyebrow: "YouInSports Foundation",
  headline: "Behind Every Dream Is a Chance to Rise.",
  /** The word the headline rises to, set in the brand orange. */
  highlight: "Rise",
  lead: {
    opening: "Every athlete has a dream.",
    rest: "We believe talent deserves the opportunity to shine. Through support, connections, and opportunities, we help athletes take their next step towards achieving their sporting ambitions.",
  },
  primaryCta: "Meet the Athletes",
  secondaryCta: "Our Mission",
};

export const FOUNDATION_MISSION = {
  label: "Our mission",
  heading: "We Believe Every Athlete Deserves a Chance.",
  /** The first sentence of the first paragraph, set larger as the section's lead. */
  lead: "Behind every sporting achievement is a journey filled with dedication, discipline, and determination.",
  body: [
    "But talent alone is not always enough. Athletes also need opportunities, encouragement, connections, and support.",
    "The YouInSports Foundation aims to help bridge that gap. We support talented athletes wherever we can, helping them move closer to their goals and giving their sporting journeys the attention they deserve.",
  ],
  /**
   * The gap the mission describes, drawn as a diagram: what athletes bring on
   * one side, what they also need on the other. Both lists are the mission's
   * own words.
   */
  gap: {
    bring: { title: "What athletes bring", items: ["Dedication", "Discipline", "Determination"] },
    need: { title: "What they also need", items: ["Opportunities", "Encouragement", "Connections", "Support"] },
    bridge: "YouInSports Foundation",
    gapLabel: "The gap",
  },
};

export type SupportPillar = {
  id: "financial" | "connections" | "visibility" | "community";
  title: string;
  body: string;
};

export const FOUNDATION_SUPPORT = {
  label: "How we support athletes",
  heading: "Helping Athletes Move Forward.",
  note: "Support looks different for every athlete. What we can offer depends on the opportunities and resources available at the time, and we help wherever we can.",
  pillars: [
    {
      id: "financial",
      title: "Financial Support",
      body: "Where resources allow, we help athletes with essential training and competition expenses so they can focus on their sporting goals.",
    },
    {
      id: "connections",
      title: "Connections and Opportunities",
      body: "We help athletes connect with sponsors, supporters, and people who can contribute to their sporting journeys.",
    },
    {
      id: "visibility",
      title: "Visibility and Recognition",
      body: "We help bring talented athletes and their achievements into the spotlight, giving their stories the recognition they deserve.",
    },
    {
      id: "community",
      title: "Encouragement and Community",
      body: "We believe no athlete should feel alone in their journey. We aim to build a community that encourages and supports sporting ambitions.",
    },
  ] satisfies SupportPillar[],
};

/**
 * The athlete the page features. Supplied for the page: her name, her sports,
 * the support and what it was for, and her words. Don't add her age, hometown,
 * results, medals or rankings unless they're confirmed.
 */
export const FEATURED_ATHLETE = {
  label: "Supported athlete",
  name: "Shraddha Kadu",
  initials: "SK",
  sports: ["Athletics", "Speed-Skating"],
  heading: "A Dream Worth Supporting.",
  story:
    "Every athlete's journey is different. Shraddha Kadu's journey is an example of what can happen when talent meets opportunity and support. Through the YouInSports Foundation, she received $2,000 towards her training and competition expenses as she continued pursuing her sporting ambitions.",
  support: {
    /** One example of the Foundation's support, not a promise of ongoing or universal funding. */
    amount: "$2,000",
    issuer: "YouInSports Foundation",
    kind: "Athlete Support",
    caption: "Support provided towards training and competition expenses.",
  },
  /** Her words, exactly as she gave them. */
  quote:
    "YouInSports connected me with a sponsor who funded my journey to the national championships. Without this platform, I wouldn't have had the opportunity to compete at this level and achieve my dreams. This app is literally life-changing!",
};

export const FOUNDATION_IMPACT = {
  label: "Our impact",
  heading: ["Small Acts of Support.", "Bigger Possibilities."],
  /** The one confirmed example. There are no totals to show, and none are made up. */
  figure: FEATURED_ATHLETE.support.amount,
  caption: "Support provided to Shraddha Kadu for training and competition expenses.",
  note: "Support doesn't have to be big to matter. At the right moment, it can help an athlete take the next step in their journey.",
  storyLink: "Read Shraddha's story",
};

export const FOUNDER = {
  label: "Founder & leadership",
  name: "Roshan Ingole",
  initials: "RI",
  role: "Founder & CEO",
  company: "YouInSports",
  heading: "A Vision to Make Sports Opportunities More Accessible.",
  intro:
    "Roshan Ingole founded YouInSports with a vision to help athletes connect with the support, recognition, and opportunities they need to grow. Through YouInSports, he aims to make the sporting ecosystem more connected and accessible for athletes at every level.",
  /** His words, exactly as he gave them. */
  quote:
    "YouInSports has revolutionized how amateur athletes connect with opportunities and support. By bringing the power of networking to sports, we're helping athletes at all levels achieve their dreams. This platform is literally life-changing!",
};

export const FOUNDATION_BELIEF = {
  label: "Our belief",
  heading: ["Talent Is Everywhere.", "Opportunity Should Be Too."],
  body: "Some athletes have everything they need to pursue their dreams. Others simply need someone to believe in their potential, make a connection, or help them take the next step.",
  closing: "We want to be part of creating those possibilities.",
};

export const FOUNDATION_CTA = {
  label: "Connect with us",
  heading: "Every Great Sporting Journey Starts With a Chance.",
  body: "Know a talented athlete with a dream worth supporting? We would love to hear their story.",
  primary: { label: "Connect With Us", href: "/contact" },
  secondary: { label: "Explore YouInSports", href: "/" },
};

/* -- Photographs ------------------------------------------------------- */

/**
 * The page shows two photographs, one for each of the people it's about:
 * the athlete it features and its founder.
 */
export type FoundationPhotoId = "shraddhaPortrait" | "founderPortrait";

export type FoundationPhoto = {
  /**
   * The file, as served from `public/`. Save the photograph there under this
   * name and it replaces the placeholder. There's no other step. A missing
   * file shows the placeholder, never a broken image.
   */
  src: string;
  /** Describe what the photograph actually shows once it's added. */
  alt: string;
  /** Shape and size to export at. The frame on the page holds this shape. */
  ratio: string;
  size: string;
  /** Set on the placeholder while the photograph is missing. */
  label: string;
  /** Initials set large on a portrait's placeholder. */
  monogram?: string;
  /**
   * Which part of the photograph to keep when the frame crops it (CSS
   * `object-position`), e.g. `"50% 20%"` to keep a face near the top.
   */
  focus?: string;
};

/**
 * Both photographs, in one place. See `public/foundation/README.md` for how
 * to replace them.
 */
export const FOUNDATION_PHOTOS: Record<FoundationPhotoId, FoundationPhoto> = {
  shraddhaPortrait: {
    src: "/foundation/shraddha-kadu-portrait.webp",
    alt: "Shraddha Kadu smiling on an athletics ground, holding up the medals around her neck",
    ratio: "4:5 portrait",
    size: "1600 × 2000 px",
    label: "Shraddha Kadu",
    monogram: FEATURED_ATHLETE.initials,
    focus: "50% 30%",
  },
  founderPortrait: {
    src: "/foundation/roshan-ingole-founder.webp",
    alt: "Roshan Ingole, Founder & CEO of YouInSports, smiling outdoors in a white T-shirt",
    ratio: "4:5 portrait",
    size: "1600 × 2000 px",
    label: "Roshan Ingole",
    monogram: FOUNDER.initials,
    // His face sits a touch right of centre in the original.
    focus: "52% 30%",
  },
};

/** Which photographs are in place: the path when the file exists, `null` while the placeholder shows. */
export type FoundationPhotoSources = Record<FoundationPhotoId, string | null>;
