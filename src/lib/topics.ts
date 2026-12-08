// The site's sections, in one place. The home page pie menu, the header, the phone menu and the footer
// all read this list, so the names and the order match everywhere. Each topic links to the one page
// that owns it, so nothing is duplicated.

export type Topic = {
  id: string
  label: string // may contain "\n" to break onto two lines in the slice
  description: string
  href: string
  icon: "clock" | "calendar" | "heart" | "book" | "youth" | "hall" | "visit" | "volunteer"
  photo: string
}

export const topics: Topic[] = [
  { id: "prayer", label: "Prayer\ntimes", description: "Daily adhan and iqamah, and Jumuʼah", href: "/prayer-times", icon: "clock", photo: "/media/photo-m-prayer.webp" },
  { id: "events", label: "Events", description: "Weekly programs, lectures and community events", href: "/events", icon: "calendar", photo: "/media/photo-m-programs.webp" },
  { id: "donate", label: "Donate", description: "Zakat, sadaqah and the fundraising dinner", href: "/donate", icon: "heart", photo: "/media/photo-m-donate.webp" },
  { id: "iqra", label: "Iqra\nAcademy", description: "Full-time K–8 school and Sunday school", href: "/iqra-academy", icon: "book", photo: "/media/iqra/sunday-photo.webp" },
  { id: "youth", label: "Youth", description: "Halaqahs, socials and mentorship for ages 13+", href: "/youth", icon: "youth", photo: "/media/youth/group.webp" },
  { id: "hall", label: "Banquet\nhall", description: "Le Crystal Manor: weddings and events for up to 350", href: "/lecrystalmanor", icon: "hall", photo: "/media/manor/hall-1.webp" },
  { id: "visit", label: "Visit and\nlearn", description: "Masjid tours, the Revert Program and interfaith", href: "/revert-and-interfaith", icon: "visit", photo: "/media/outreach/interfaith.webp" },
  { id: "volunteer", label: "Volunteer", description: "Give your time and skills to the masjid", href: "/volunteer", icon: "volunteer", photo: "/media/youth/taco-3.webp" },
]

/** Pages that belong to the masjid itself rather than a topic. Shown after the topics in menus. */
export const masjidPages = [
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
]

/** One-line label for menus ("Prayer\ntimes" -> "Prayer times"). */
export const menuLabel = (t: { label: string }) => t.label.replace("\n", " ")

/** True when the current path is this page or one of its sub-pages. */
export const isCurrent = (path: string, href: string) => path === href || path.startsWith(href + "/")
