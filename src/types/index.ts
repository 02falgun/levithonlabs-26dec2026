// ─── Config File Types ────────────────────────────────────────────────────────
export interface NavLink {
  name: string;
  url: string;
}

export interface Menu {
  main: NavLink[];
  footer_col_1_title: string;
  footer_col_2_title: string;
  footer_col_3_title: string;
  footer_primary: NavLink[];
  footer_resource: NavLink[];
  footer_legal: NavLink[];
}

// ─── Content Collection Interfaces ───────────────────────────────────────────
export interface ButtonConfig {
  enable: boolean;
  label: string;
  link: string;
  secondary_label?: string;
  secondary_link?: string;
}

export interface FeatureItem {
  logo: string;
  title: string;
  description?: string;
  is_starred: boolean;
}

export interface OurFeaturesSection {
  badge?: string;
  title: string;
  content?: string;
  subtitle?: string;
  items: FeatureItem[];
}

export interface HomepageData {
  banner: {
    title: string;
    content: string;
    button_primary: ButtonConfig;
    button_secondary: ButtonConfig;
  };
  main_features: {
    enable: boolean;
    title: string;
    content: string;
    items: string[];
  };
  value_props: {
    enable: boolean;
    title: string;
    content: string;
    items: Array<{ logo: string; title: string; list?: string[] }>;
  };
  our_features: OurFeaturesSection & { enable: boolean };
  testimonial_quote: { enable: boolean; title: string; quote: string };
  single_testimonial: {
    enable: boolean;
    stats: Array<{ value: string; label: string }>;
    testimonial: {
      badge?: string;
      quote: string;
      name: string;
      company: string;
      link?: string;
      link_label?: string;
    };
  };
  growth_process: {
    enable: boolean;
    title: string;
    items: Array<{ logo: string; title: string; content: string }>;
    button: ButtonConfig;
  };
  integrations: {
    enable: boolean;
    title: string;
    subtitle?: string;
    items: Array<{ icon?: string; alt: string; label?: string }>;
  };
  lead_generation: {
    enable: boolean;
    title: string;
    subtitle: string;
    content: string;
    list: string[];
    button: ButtonConfig;
  };
  pricing: { enable: boolean; title: string; content: string };
}

export interface AboutData {
  title: string;
  meta_title?: string;
  description?: string;
  page_header: { title: string; subtitle: string; image?: string };
  stats: { enable: boolean; items: Array<{ value: string; label: string }> };
  mission_vision?: {
    enable: boolean;
    badge?: string;
    title: string;
    mission_title: string;
    mission: string;
    vision_title: string;
    vision: string;
    note?: string;
  };
  our_team: {
    enable: boolean;
    badge?: string;
    title: string;
    members: Array<{ image?: string; name: string; role: string; bio?: string }>;
  };
  core_values: OurFeaturesSection & { enable: boolean };
}

export interface ServicesData {
  title: string;
  meta_title?: string;
  description?: string;
  banner: {
    title: string;
    content: string;
    button_primary: ButtonConfig;
    button_secondary: ButtonConfig;
  };
  smart_platform: {
    enable: boolean;
    title: string;
    cards: Array<{
      title: string;
      subtitle?: string;
      logo?: string;
      image?: string;
      classNames?: string;
    }>;
  };
  service_features: {
    enable: boolean;
    items: Array<{
      title: string;
      badge?: string;
      href?: string;
      reverse: boolean;
      items: Array<{ icon: string; title: string; content: string }>;
    }>;
  };
}

export interface PricingData {
  title: string;
  meta_title?: string;
  description?: string;
  page_header: { badge?: string; title: string; content: string };
  toggler: { monthly_label: string; yearly_label: string };
  disclaimer?: string;
  plans: Array<{
    title: string;
    service_key?: string;
    price: string;
    yearly_price: string;
    price_prefix?: string;
    price_suffix?: string;
    is_featured: boolean;
    offer_text?: string;
    button: ButtonConfig;
    description: string;
    features: Array<{ label: string; included: boolean; tooltip?: string }>;
  }>;
  comparison: {
    enable: boolean;
    badge?: string;
    title: string;
    headers: Array<{ label: string }>;
    rows: Array<{ feature: string; values: Array<string | boolean> }>;
  };
}

export interface ContactData {
  title: string;
  meta_title?: string;
  description?: string;
  page_header: { title: string; subtitle: string };
  contact_info: {
    enable: boolean;
    items: Array<{
      type: string;
      title: string;
      detail: string;
      subdetail?: string;
      link?: string;
      icon?: string;
    }>;
  };
}

export interface IntegrationsData {
  title: string;
  meta_title?: string;
  description?: string;
  page_header: { title: string };
  integrations: {
    enable: boolean;
    items: Array<{ icon: string; title: string; category?: string; class?: string }>;
  };
}

export interface CareersData {
  title: string;
  meta_title?: string;
  description?: string;
  page_header: { title: string };
  what_we_offer?: {
    enable: boolean;
    title: string;
    subtitle: string;
    offers?: Array<{ logo: string; title: string; list?: string[] }>;
  };
  empty_state?: {
    title: string;
    description: string;
    email: string;
    button_label: string;
  };
}

export interface BlogIndexData {
  title: string;
  meta_title?: string;
  description?: string;
  page_header?: { title: string };
  empty_state?: {
    title: string;
    description: string;
    button_label: string;
    button_link: string;
  };
}

export interface CtaSection {
  enable: boolean;
  badge?: string;
  title: string;
  description: string;
  button: ButtonConfig;
}

export interface FaqSection {
  enable: boolean;
  title: string;
  description: string;
  button: ButtonConfig;
  items: Array<{ question: string; answer: string }>;
}

export interface BrandsSection {
  enable: boolean;
  title: string;
  names?: string[];
  images?: Array<{ src: string; alt: string }>;
}

export interface OurStorySection {
  enable: boolean;
  badge?: string;
  title: string;
  ceo: { image?: string; name: string; role: string };
  letter: string;
  letter_points_title?: string;
  letter_points: string[];
  closing_content?: string;
  button: ButtonConfig;
}

export interface TestimonialSection {
  enable: boolean;
  title: string;
  subtitle?: string;
  testimonials: Array<{
    badge?: string;
    name: string;
    designation: string;
    content: string;
    link?: string;
    link_label?: string;
  }>;
}

export interface ComparisonRowSection {
  enable: boolean;
  title: string;
  items: Array<{
    title: string;
    icon?: string;
    description?: string;
    price: string;
  }>;
}

export interface BusinessNeedsSection {
  enable: boolean;
  title: string;
  items: Array<{
    icon?: string;
    image?: string;
    number: string;
    title: string;
    content: string;
  }>;
}

export interface LegalPageData {
  title: string;
  meta_title?: string;
  description?: string;
}

// ─── Dynamic Portfolio Types (Supabase) ──────────────────────────────────────
export type ProjectStatus = "draft" | "published";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectTestimonial {
  quote: string;
  author?: string;
  role?: string;
  company?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client_name: string | null;
  industry: string | null;
  category: string;
  project_type: string | null;
  short_description: string;
  description: string | null;
  overview: string | null;
  challenge: string | null;
  solution: string | null;
  features: string[];
  technologies: string[];
  tags: string[];
  location: string | null;
  completion_date: string | null;
  live_url: string | null;
  github_url: string | null;
  publication_url: string | null;
  cover_image: string | null;
  client_logo: string | null;
  gallery: string[];
  video_url: string | null;
  results: ProjectMetric[];
  testimonial: ProjectTestimonial | null;
  featured: boolean;
  display_order: number;
  status: ProjectStatus;
  seo_title: string | null;
  seo_description: string | null;
  og_image: string | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
}
