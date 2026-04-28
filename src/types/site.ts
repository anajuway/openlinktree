/**
 * OpenLinkTree — type definitions for the site config.
 *
 * Edit `src/config/site.config.ts` to customize. These types describe what
 * goes there. The page reads the config and renders the matching widgets.
 */

export type IconName =
  | "instagram"
  | "twitter"
  | "x"
  | "github"
  | "linkedin"
  | "youtube"
  | "tiktok"
  | "twitch"
  | "spotify"
  | "discord"
  | "whatsapp"
  | "telegram"
  | "mail"
  | "phone"
  | "globe"
  | "link"
  | "store"
  | "kit"
  | "heart"
  | "star";

/** A single link card. */
export interface LinkItem {
  label: string;
  href: string;
  /** Optional small caption shown under the label. */
  description?: string;
  /** Built-in icon name. Falls back to a generic link icon if omitted. */
  icon?: IconName;
  /** If true, renders with a stronger color treatment to draw the eye. */
  highlight?: boolean;
}

/** A discount/coupon card with copy-to-clipboard code. */
export interface CouponItem {
  brand: string;
  description: string;
  code: string;
  discount: string;
  href: string;
  /** Optional path under /public, e.g. "/images/brand-logo.png". */
  logo?: string;
  /** Brand background color. If set, the card uses a colored background. */
  brandBg?: string;
  /** Accent color used for borders, code chip, button. */
  brandAccent?: string;
  /** Text color over `brandBg`. */
  brandText?: string;
}

/** Profile / hero block at the top of the page. */
export interface Profile {
  name: string;
  handle?: string;
  bio?: string;
  /** Path under /public, e.g. "/images/avatar.jpg". */
  avatar?: string;
}

/** Theme tokens — colors, font, and the animated aurora background. */
export interface Theme {
  /** Page background color. */
  bg: string;
  /** Primary text color. */
  text: string;
  /** Muted/secondary text color (use rgba for transparency). */
  textMuted: string;
  /** Main accent color used by highlights, links, buttons. */
  accent: string;
  /** Stronger accent variant for hover/active states. */
  accentStrong: string;
  /** Lighter accent used as background for code chips. */
  accentLight: string;
  /** Card foreground (for white/light cards). */
  cardSurface: string;
  /** Border-radius used by cards. */
  radius: string;
  /** Maximum content width. */
  maxWidth: string;
  /** Google Fonts family name (e.g. "DM Sans"). */
  fontFamily: string;
  /** Google Fonts URL — keep in sync with fontFamily. */
  fontUrl: string;
  /** Three colors used by the WebGL aurora background gradient. */
  aurora: { color1: string; color2: string; color3: string };
}

/** A widget is one renderable block under the hero. Add as many as you want. */
export type Widget =
  | { type: "links"; title?: string; items: LinkItem[] }
  | { type: "coupons"; title?: string; items: CouponItem[] };

/** SEO / meta tags. */
export interface SEO {
  title: string;
  description: string;
  /** "pt-BR", "en", "es"... */
  lang: string;
  /** Optional path under /public for the OG image (1200x630 recommended). */
  ogImage?: string;
}

/** The full site config. Exported by `src/config/site.config.ts`. */
export interface SiteConfig {
  profile: Profile;
  seo: SEO;
  theme: Theme;
  widgets: Widget[];
  /** Footer text rendered below the widgets. Use {year} for the current year. */
  footer?: string;
}
