// Pages the AI navigator can open. Shared by the token route (tool list) and the browser actions.

export const NAVIGATOR_PAGES = [
  { id: "home", label: "Home", href: "/" },
  { id: "prayer-times", label: "Prayer times", href: "/prayer-times" },
  { id: "events", label: "Events", href: "/events" },
  { id: "donate", label: "Donate", href: "/donate" },
  { id: "iqra-academy", label: "Iqra Academy", href: "/iqra-academy" },
  { id: "sunday-school", label: "Iqra Sunday School", href: "/iqra-academy/sunday-school" },
  { id: "full-time-school", label: "Iqra full-time school", href: "/iqra-academy/full-time-school" },
  { id: "youth", label: "Youth", href: "/youth" },
  { id: "banquet-hall", label: "Banquet hall (Le Crystal Manor)", href: "/lecrystalmanor" },
  { id: "visit-and-learn", label: "Visit and learn (tours, Revert Program, interfaith)", href: "/revert-and-interfaith" },
  { id: "volunteer", label: "Volunteer", href: "/volunteer" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
  { id: "app", label: "Mobile app", href: "/app" },
  { id: "accessibility", label: "Accessibility", href: "/accessibility" },
] as const
