/**
 * ============================================================================
 *  OpenLinkTree — site config
 * ============================================================================
 *
 *  This is the ONE file you edit to make the site yours.
 *
 *    1. Update the `profile` block with your name, handle, bio and avatar.
 *    2. Update `seo` (title, description, language).
 *    3. Tweak `theme` colors and font.
 *    4. Edit the `widgets` array — add/remove links and coupons.
 *
 *  Drop your images into `public/images/` and reference them like
 *  `"/images/your-file.jpg"`. The `public/` prefix is implicit.
 *
 *  See `src/types/site.ts` for the full shape and `README.md` for examples.
 * ============================================================================
 */

import type { SiteConfig } from "~/types/site";

export const site: SiteConfig = {
  profile: {
    name: "Your Name",
    handle: "@yourhandle",
    bio: "A short tagline about who you are and what you do.",
    avatar: "/images/avatar.svg",
  },

  seo: {
    title: "Your Name — Links",
    description: "Curated links and resources from Your Name.",
    lang: "en",
    ogImage: "/images/og.png",
  },

  theme: {
    bg: "#FAF5EE",
    text: "#1A120D",
    textMuted: "rgba(26,18,13,0.6)",
    accent: "#8B5E3C",
    accentStrong: "#6B4226",
    accentLight: "#E8D5C0",
    cardSurface: "rgba(255, 255, 255, 0.72)",
    radius: "16px",
    maxWidth: "480px",
    fontFamily: "DM Sans",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300&display=swap",
    aurora: {
      color1: "#FAF5EE",
      color2: "#F0E2D0",
      color3: "#E8D5C0",
    },
  },

  widgets: [
    {
      type: "links",
      items: [
        {
          label: "My Website",
          href: "https://example.com",
          description: "example.com",
          icon: "globe",
          highlight: true,
        },
        {
          label: "Email me",
          href: "mailto:hello@example.com",
          description: "hello@example.com",
          icon: "mail",
        },
        {
          label: "Instagram",
          href: "https://instagram.com/yourhandle",
          description: "@yourhandle",
          icon: "instagram",
        },
        {
          label: "GitHub",
          href: "https://github.com/yourhandle",
          description: "github.com/yourhandle",
          icon: "github",
        },
      ],
    },
    {
      type: "coupons",
      title: "Featured discounts",
      items: [
        {
          brand: "Example Brand",
          description: "Healthy snacks delivered.",
          code: "OPENLINK10",
          discount: "10% off",
          href: "https://example.com",
          // logo: "/images/example-logo.png",
          brandBg: "#1552CC",
          brandAccent: "#0A2F7A",
          brandText: "#FFFFFF",
        },
      ],
    },
  ],

  footer: "© {year} Your Name · Powered by OpenLinkTree",
};
