import type { ReactNode } from "react";

// About
export type AboutHeroContent = {
    data: {
        breadcrumb?: { label: string; linkTo?: string }[];
        eyebrow?: string;
        titleStart: string;
        titleAccent: string;
        description?: string;
        linkText?: string;
        linkTo?: string;
        image?: { src: string; alt?: string };
        stats?: { value: number; label: string; prefix?: string; suffix?: string; plain?: boolean }[];
    };
};


export interface MissionItem {
    number: string;
    title: string;
    description: string;
}

export interface MissionImage {
    src: string;
    alt: string;
}

export type Mission = {
    missionPoints : {
        eyebrow?: string;
        titleStart: string;
        titleAccent: string;
        description?: string;
        linkText?: string;
        linkTo?: string;
        listLabel?: string;
        image?: { src: string; alt?: string; captionLabel?: string; caption?: string };
        items?: { number?: string; title: string; description: string }[];
    }
};



export interface VisionImage {
  src: string;
  alt: string;
}

export interface VisionHighlight {
  number: string;
  title: string;
  description: string;
}

export interface Vision {
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  description: string;
  image: VisionImage;
  tag: string;
  highlights: VisionHighlight[];
  linkText: string;
  linkTo: string;
  imageCaption : string
}

export interface JoinMissionImage {
  src: string;
  alt: string;
}

export interface JoinMissionButton {
  text: string;
  link: string;
}

export interface JoinMission {
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  description: string;
  image: JoinMissionImage;
  imageCaption: string;
  primaryButton: JoinMissionButton;
  secondaryButton: JoinMissionButton;
  bottomNote: string;
  footerText: string;
}

// Blog
export type ContentBlock =
    | { type: "paragraph"; text: string }
    | { type: "heading"; text: string }
    | { type: "quote"; text: string; cite?: string }
    | { type: "image"; src: string; alt?: string; caption?: string }
    | { type: "list"; items: string[] };

export type BlogAuthor = {
    name: string;
    role?: string;
    image?: string;
};

export type BlogPost = {
    id?: string | number;
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    date: string; // YYYY-MM-DD
    readTime?: string;
    image: string;
    blogDetailImage: string;
    imageAlt?: string;
    author: BlogAuthor;
    tags?: string[];
    content: ContentBlock[];
    linkTo : string
};

export type BlogHeroData = {
    breadcrumb?: { label: string; linkTo?: string }[];
    eyebrow?: string;
    titleStart: string;
    titleAccent: string;
    description?: string;
    latestLabel?: string;
    image : {
        src : string,
        alt : string
    }
};

export type BlogListLabels = {
    eyebrow?: string;
    titleStart?: string;
    titleAccent?: string;
    allLabel: string;
    searchLabel: string;
    searchPlaceholder: string;
    emptyText: string;
    loadMoreText: string;
    pageSize?: number;
};

export type BlogLabels = {
    homeLabel: string;
    blogLabel: string;
    backText: string;
    readText: string;
    tocTitle: string;
    shareLabel: string;
    copyLinkText: string;
    copiedText: string;
    tagsLabel: string;
    writtenBy: string;
    relatedEyebrow: string;
    relatedTitleStart: string;
    relatedTitleAccent: string;
    relatedLinkText: string;
};

// Breadcrumb
export type breadcrumb = {
  breadcrumb: {
    label: string;
    linkTo?: string | undefined;
  }[];
  className?: string;
};

// Cause
export type GiveAmount = { value: number; impact: string };

export type CauseItem = {
  slug: string;
  featured?: boolean;
  category: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  raised: number;
  goal: number;
  supporters?: number;
  currency?: string; // e.g. "INR"
  endDate?: string; // YYYY-MM-DD, shown as days left on the featured cause
  amounts?: GiveAmount[];
  linkTo: string;
  btnText: string
};

export type CausesHeroData = {
  breadcrumb: { label: string; linkTo?: string }[];
  eyebrow?: string;
  titleStart: string;
  titleAccent: string;
  description?: string;
  currencySymbol?: string;
  primaryButton?: { text: string; link: string };
  statLabels: { raised: string; supporters: string; causes: string };
  image : {src : string, alt : string}
};

export type CausesFeaturedLabels = {
  eyebrow?: string;
  amountLabel: string;
  donateText: string;
  learnMoreLabel?: string;
  daysLabel: string;
  raisedLabel: string;
  goalLabel: string;
  supportersLabel: string;
};

export type CausesGridLabels = {
  eyebrow?: string;
  titleStart: string;
  titleAccent: string;
  description?: string;
  allLabel: string;
  raisedLabel: string;
  goalLabel: string;
  supportersLabel: string;
  donateText: string;
  learnMoreLabel?: string;
  emptyText: string;
};

export type CausesCtaData = {
  eyebrow?: string;
  titleStart: string;
  titleAccent: string;
  description?: string;
  primaryButton?: { text: string; link: string };
  secondaryButton?: { text: string; link: string };
};

export type HeroStat = { value: number; label: string; prefix?: string };

// Cause detail
export type CauseAmount = {
  value: number;
  impact?: string;
};

export type Cause = {
  slug: string;
  featured?: boolean;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  raised: number;
  goal: number;
  supporters: number;
  currency: string;
  endDate?: string;
  amounts?: CauseAmount[];
  linkTo: string;
};

export type CauseDetailLabels = {
  amountLabel: string;
  donateText: string;
  daysLabel: string;
  raisedLabel: string;
  goalLabel: string;
  supportersLabel: string;
};

export type MilestoneStatus = "done" | "current" | "upcoming";

export type CauseDetails = {
  location: string;
  story: string|[{title : string | undefined, dis : string | undefined}];
  highlights: { label: string; value: string }[];
  fundsUse: { label: string; percent: number }[];
  milestones: {
    title: string;
    description: string;
    date: string;
    status: MilestoneStatus;
  }[];
  updates: { date: string; title: string; body: string }[];
  team: { name: string; role: string }[];
  faqs: { question: string; answer: string }[];
};

export type DetailSectionLabels = {
  storyTitle: string;
  highlightsTitle: string;
  fundsTitle: string;
  milestonesTitle: string;
  updatesTitle: string;
  teamTitle: string;
  faqTitle: string;
  locationLabel: string;
  emptyText?: string;
  milestoneStatus: Record<MilestoneStatus, string>;
};

// Contact
export type ContactHero = {
    breadcrumb?: { label: string; linkTo?: string }[];
    eyebrow?: string;
    titleStart: string;
    titleAccent: string;
    description?: string;
    ideaNote?: string;
    ideaHighlight?: string;
    image?: { src: string; alt?: string };
    imageCaption?: string;
    scrollText?: string;
    scrollTarget?: string;
};

export type ContactMethod = {
    id: string;
    icon: string;
    title: string;
    description: string;
    value: string;
    link: string;
};

export type ContactField = {
    name: string;
    label: string;
    placeholder?: string;
    type?: "text" | "email" | "tel" | "number" | "textarea";
    required?: boolean;
};

export type ContactSection = {
    eyebrow?: string;
    titleStart: string;
    titleAccent: string;
    description?: string;
    ideaNote?: string;
    ideaHighlight?: string;
    contactMethods?: ContactMethod[];
    form?: {
        eyebrow?: string;
        title?: string;
        description?: string;
        fields: ContactField[];
        submitText: string;
        successMessage: string;
        errorMessage?: string;
        resetText?: string;
    };
};

// Gallery
export type GalleryBreadcrumbItem = {
  label: string;
  linkTo?: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export type GalleryHeroData = {
  breadcrumb: GalleryBreadcrumbItem[];
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  description: string;
  image: GalleryImage;
  imageCaption: string;
  scrollText: string;
  scrollTarget: string;
};

export type GalleryCategory = {
  id: string;
  label: string;
};

export type GalleryItem = {
  id: number;
  category: string;
  categoryLabel: string;
  title: string;
  description: string;
  image: GalleryImage;
  year: string;
  size: "large" | "normal";
};

export type GallerySectionData = {
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  description: string;
  allLabel: string;
  emptyMessage: string;
  categories: GalleryCategory[];
  items: GalleryItem[];
  bottomNote: string;
  bottomLinkText: string;
  bottomLink: string;
};

export type GalleryPageData = {
  galleryHero: GalleryHeroData;
  gallerySection: GallerySectionData;
};

// Header
export type headerContent = {
    logo : {src : string, alt : string}|undefined
    navItems : { label: string; linkTo: string; } [],
    btnText: string,
    linkToBtn : string
}

export type footerContent = {
  logo?: { src: string; alt?: string };
  about?: string;
  cta?: {
    title: string;
    titleAccent?: string;
    text?: string;
    btnText?: string;
    linkTo?: string;
    backgroundImage?: { src: string; alt?: string };
  };
  newsletter?: { title: string; placeholder?: string; btnText?: string; successText?: string };
  columns?: { title: string; links: { label: string; linkTo: string }[] }[];
  contact?: { title?: string; address?: string; email?: string; phone?: string };
  socials?: { label: string; linkTo: string; icon?: string }[];
  copyright?: string;
  legalLinks?: { label: string; linkTo: string }[];
  wordmark?: string;
};

// Home
export type HeroImage = {
  src: string;
  alt: string;
  badge?: string;
};

export type HeroContent = {
  data: {
    eyebrow: string;
    titleLight: string;
    titleAccent: string;
    description: string;

    primaryBtn: {
      text: string;
      linkTo: string;
    };

    secondaryBtn?: {
      text: string;
      linkTo: string;
    };

    

    // Right-side image slider
    images: HeroImage[];

    slider?: {
      autoplay?: boolean;
      interval?: number;
    };
  };
};

// Program
export type ProgramStat = {
    value: number;
    label: string;
    prefix?: string;
    suffix?: string;
    plain?: boolean; // true skips thousands separators, for years
};

export type ProgramItem = {
    id: string;
    number?: string;
    category?: string;
    title: string;
    description: string;
    image?: string;
    imageAlt?: string;
    stats?: ProgramStat[];
    highlights?: string[];
};

export type ProgramsHeroData = {
    breadcrumb : { label: string; linkTo?: string }[];
    eyebrow?: string;
    titleStart: string;
    titleAccent: string;
    description?: string;
    indexLabel?: string;
    image?: { src: string; alt?: string };
};



export type ProgramsCtaData = {
    breadcrumb?: { label: string; linkTo?: string }[];
    eyebrow?: string;
    titleStart: string;
    titleAccent: string;
    description?: string;
    primaryButton?: { text: string; link: string };
    secondaryButton?: { text: string; link: string };
};

// Team
export type TeamHero = {
    breadcrumb: { label: string; linkTo?: string }[];
    eyebrow?: string;
    titleStart: string;
    titleAccent: string;
    description?: string;
    scrollText?: string;
    scrollTarget?: string;
    images?: { src: string; alt?: string }[];
    bannerImage : {
        src : string,
        alt : string
    }
};

export type TeamMember = {
    name: string;
    role: string;
    department?: string;
    bio?: string;
    image?: string;
    imageAlt?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
};

export type TeamSection = {
    eyebrow?: string;
    titleStart: string;
    titleAccent: string;
    description?: string;
    allLabel?: string;
    members: TeamMember[];
    cta?: { text?: string; linkText?: string; linkTo?: string };
};
