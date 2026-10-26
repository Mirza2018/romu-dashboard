/**
 * Romu Dashboard Color System
 * 
 * Centralized color definitions and design tokens.
 * Easy to update or customize anytime.
 */

export const ROMU_COLORS = {
  // Base canvas & surfaces
  background: "#F7F5F0",       // Warm linen eggshell background
  foreground: "#1C1917",       // Rich warm charcoal text
  card: "#FFFFFF",             // Crisp clean white for cards/tables
  cardBorder: "#EAE5DD",       // Soft warm border
  cardMuted: "#FAF8F5",        // Very soft inner surface
  
  // Sidebar
  sidebar: {
    background: "#FFFFFF",
    border: "#EFEBE4",
    foreground: "#78716C",
    activeBackground: "#F3EFEA", // Beige active pill background
    activeForeground: "#1C1917", // Charcoal active text & icon
    sectionHeader: "#A8A29E",    // Section headers: CONTENT, PEOPLE, etc.
    userCard: "#F6F3EE",         // Amanda user profile card bg
    avatarBg: "#EBDCCB",         // Warm peach/tan avatar bg
    avatarText: "#574A3D",
  },

  // Primary interactive (buttons, active tabs/pages)
  primary: {
    DEFAULT: "#22201E",         // Dark espresso/charcoal
    hover: "#383430",
    foreground: "#FFFFFF",
  },

  // Cancel / Secondary actions
  cancel: {
    DEFAULT: "#FFFFFF",
    border: "#E2DDD5",
    foreground: "#44403C",
    hover: "#FAF8F5",
  },

  // Brand Accent: Signature Warm Terracotta / Clay
  accent: {
    DEFAULT: "#D4704B",         // Main terracotta (charts, active underlines, waveforms)
    hover: "#C05F3A",
    light: "#FBF1EB",          // Subtle warm tint
    border: "#F2D8CB",
    text: "#B95229",
  },

  // Status Badges
  status: {
    published: {
      badgeBg: "#EBF5EE",      // Sage green tint
      badgeText: "#2D7A58",    // Sage forest green text
      badgeDot: "#2D7A58",     // Dot indicator
      border: "#D0EAD9",
      bar: "#5B9B78",          // Stat progress bar color
    },
    draft: {
      badgeBg: "#FDF6E3",      // Warm amber/gold tint
      badgeText: "#A06C1C",    // Amber text
      badgeDot: "#DEB065",     // Dot indicator
      border: "#F6E6BC",
      bar: "#DEB065",          // Stat progress bar color
    },
  },

  // Content Category Pill Tags
  categories: {
    "for-sleep": {
      name: "For sleep",
      bg: "#EFECE6",
      text: "#4F4A45",
      border: "#E3DDD3",
      dot: "#8C857B",
    },
    "for-mornings": {
      name: "For mornings",
      bg: "#FDF5DF",
      text: "#8C6819",
      border: "#F6E7B7",
      dot: "#D9A229",
    },
    "calm-down": {
      name: "Calm down",
      bg: "#E5F2EC",
      text: "#2A7253",
      border: "#C6E4D6",
      dot: "#369970",
    },
    "overthinking": {
      name: "Overthinking",
      bg: "#FDECE7",
      text: "#AD4F38",
      border: "#F7D2C7",
      dot: "#D9684C",
    },
  },

  // Placement Badges (Featured / Recommended)
  placement: {
    featured: {
      bg: "#FFFFFF",
      text: "#44403C",
      border: "#E5E0D8",
    },
    recommended: {
      bg: "#FFFFFF",
      text: "#44403C",
      border: "#E5E0D8",
    },
  },

  // Callout / Alert Banners
  callout: {
    bg: "#FBF2EB",             // Warm terracotta alert
    border: "#F3E1D4",
    icon: "#C8623B",
    text: "#7A4225",
  },
  warningCallout: {
    bg: "#FEF7E8",             // Soft yellow/amber warning
    border: "#FCE3B4",
    icon: "#9E641B",
    text: "#7A4E15",
  },

  // Floating Multi-Selection Action Bar
  floatingBar: {
    background: "#242220",
    foreground: "#FFFFFF",
    delete: "#E56B55",
    clear: "#A8A29E",
  },

  // Form & Inputs
  input: {
    bg: "#FFFFFF",
    border: "#E2DDD5",
    focusBorder: "#D4704B",
    text: "#1C1917",
    placeholder: "#A8A29E",
  },

  // Audio Player
  audio: {
    bg: "#FAF7F2",
    border: "#EAE5DD",
    waveformActive: "#D4704B",
    waveformInactive: "#DDD6CB",
  },
} as const;

export type RomuCategoryKey = keyof typeof ROMU_COLORS.categories;
export type RomuStatusKey = keyof typeof ROMU_COLORS.status;

