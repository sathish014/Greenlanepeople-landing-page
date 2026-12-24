// Non-text page data: anchors, icons and layout. All copy lives in lib/i18n/<locale>.ts.

// One header menu. `key` = label in dict.nav; `spy` = section ids that mark the item active while scrolling.
export const NAV = [
  { key: "home", href: "#top", spy: ["home"] },
  { key: "why", href: "#challenge", spy: ["challenge", "platform", "capabilities", "how"] },
  { key: "solutions", href: "#who", spy: ["who"] },
  { key: "trust", href: "#trust", spy: ["global", "trust", "implementation"] },
  { key: "pricing", href: "#engagement", spy: ["about", "engagement"] },
  { key: "faq", href: "#faq", spy: ["faq"] },
  { key: "contact", href: "#demo", spy: ["demo"] },
] as const;

export const CHANNEL_ICONS = ["call", "chat", "sms", "language", "calendar_month", "notifications_active", "smart_toy", "account_tree"];
export const CHALLENGE_ICONS = ["phone_missed", "forum", "content_paste", "dns"];

// icon, left, top, rotation (labels: dict.challenge.chips)
export const BA_CHIPS: [string, string, string, number][] = [
  ["call", "0%", "2%", -5],
  ["chat", "22%", "9%", 4],
  ["mail", "3%", "20%", 3],
  ["calendar_month", "21%", "28%", -4],
  ["dns", "0%", "40%", -3],
  ["groups", "23%", "48%", 5],
  ["inventory_2", "2%", "60%", 2],
  ["replay", "25%", "70%", -6],
];

export const WHO_ICONS = ["domain", "local_hospital", "dentistry", "accessibility_new", "biotech", "lan"];
export const TRUST_ICONS = ["record_voice_over", "clinical_notes", "support_agent", "admin_panel_settings", "shield_lock", "verified"];
export const IMPL_ICONS = ["search", "design_services", "tune", "sync_alt", "fact_check", "monitoring"];
export const STEP_ICONS = ["hub", "psychology", "rule", "bolt", "share", "support_agent"];
