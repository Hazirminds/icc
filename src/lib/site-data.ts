// Content for the Islamic Center of Cary homepage.
// PRAYER TIMES ARE SAMPLE DATA. Replace with the masjid's real calendar before launch.

export const site = {
  name: "Islamic Center of Cary",
  shortName: "ICC",
  address: "1155 W Chatham St., Cary, NC 27511",
  phone: "(919) 579-6666",
  phoneHref: "tel:+19195796666",
  mapHref: "https://maps.google.com/?q=1155+W+Chatham+St+Cary+NC+27511",
  sampleDataNotice: "Prayer times shown are sample data.",
}

export type Prayer = {
  key: "fajr" | "dhuhr" | "asr" | "maghrib" | "isha"
  name: string
  arabic: string
  adhan: string // "HH:MM" 24h
  iqamah: string // "HH:MM" 24h
}

export const prayers: Prayer[] = [
  { key: "fajr", name: "Fajr", arabic: "الفجر", adhan: "05:32", iqamah: "06:15" },
  { key: "dhuhr", name: "Dhuhr", arabic: "الظهر", adhan: "12:18", iqamah: "13:30" },
  { key: "asr", name: "Asr", arabic: "العصر", adhan: "14:58", iqamah: "15:30" },
  { key: "maghrib", name: "Maghrib", arabic: "المغرب", adhan: "17:08", iqamah: "17:13" },
  { key: "isha", name: "Isha", arabic: "العشاء", adhan: "18:35", iqamah: "20:00" },
]

export const jummah = [
  { shift: "First shift", prayer: "12:30 pm", lecture: "12:00 pm", speaker: "Sh Manzarul Islam" },
  { shift: "Second shift", prayer: "1:45 pm", lecture: "1:15 pm", speaker: "Sh Sami Kocak" },
  { shift: "Third shift", prayer: "2:50 pm", lecture: "2:30 pm", speaker: "Sh Sayed Anas Iqbal" },
]

export type WheelItem = {
  id: string
  label: string
  description: string
  href: string
  icon: "clock" | "heart" | "calendar" | "book" | "users" | "phone"
}

// The agreed six-item wheel, in clockwise order from the top.
export const wheelItems: WheelItem[] = [
  { id: "prayer-times", label: "Prayer Times", description: "Daily adhan and iqamah, and Jummah", href: "#prayer-times", icon: "clock" },
  { id: "donate", label: "Donate", description: "Support the masjid and its services", href: "#donate", icon: "heart" },
  { id: "programs", label: "Programs", description: "Halaqahs, classes and community events", href: "#programs", icon: "calendar" },
  { id: "iqra-academy", label: "Iqra Academy", description: "Weekend Islamic school for children", href: "#iqra-academy", icon: "book" },
  { id: "youth", label: "Youth", description: "Activities and mentoring for young Muslims", href: "#youth", icon: "users" },
  { id: "contact", label: "Contact Us", description: "Address, phone and directions", href: "#contact", icon: "phone" },
]

export const programs = [
  { when: "Every Sunday, 10:00 am", title: "IQRA Sunday School", note: "Sep 13 through June 6, 2027" },
  { when: "Last Sunday of each month, after Fajr", title: "Surah Yasin Halaqah", note: "Open to all" },
  { when: "Last Wednesday of each month, 6:30 pm", title: "Revert Program", note: "Support for new Muslims" },
]

// Placeholder copy to be confirmed with the masjid.
export const placeholders = {
  iqra: "Iqra Academy offers weekend Quran, Arabic and Islamic studies for children. Enrollment details will be added here.",
  youth: "Youth programs, sports nights and mentoring. The schedule will be added here once confirmed with the youth committee.",
  donate: "Your donation keeps the masjid open, supports Iqra Academy and funds community services. Online giving will link here.",
}
