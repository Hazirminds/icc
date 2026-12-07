// Content for the Islamic Center of Cary homepage.
// PRAYER TIMES ARE SAMPLE DATA. Replace with the masjid's real calendar before launch.

export const site = {
  name: "Islamic Center of Cary",
  shortName: "ICC",
  address: "1155 W Chatham St, Cary, NC 27511",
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
  { key: "fajr", name: "Fajr", arabic: "الفجر", adhan: "05:51", iqamah: "06:15" },
  { key: "dhuhr", name: "Dhuhr", arabic: "الظهر", adhan: "12:13", iqamah: "13:00" },
  { key: "asr", name: "Asr", arabic: "العصر", adhan: "14:56", iqamah: "15:30" },
  { key: "maghrib", name: "Maghrib", arabic: "المغرب", adhan: "17:05", iqamah: "17:10" },
  { key: "isha", name: "Isha", arabic: "العشاء", adhan: "18:27", iqamah: "19:45" },
]

export const jummah = [
  { shift: "1st shift", prayer: "12:30", lecture: "12:00", speaker: "Sh Manzarul Islam" },
  { shift: "2nd shift", prayer: "13:45", lecture: "13:15", speaker: "Sh Sami Kocak" },
  { shift: "3rd shift", prayer: "14:50", lecture: "14:30", speaker: "Sh Sayed Anas Iqbal" },
]

export type WheelItem = {
  id: string
  label: string
  description: string
  href: string
  icon: "clock" | "heart" | "calendar" | "book" | "users" | "phone"
  color: string // icon colour on the white chip
  photo: string
  photoAlt: string
}

// The agreed six-item wheel, clockwise from the top.
export const wheelItems: WheelItem[] = [
  {
    id: "prayer-times",
    label: "Prayer Times",
    description: "Daily adhan and iqamah, Jumuʼah and the monthly timetable",
    href: "#prayer-times",
    icon: "clock",
    color: "#0B6B58",
    photo: "/media/photo-m-prayer.webp",
    photoAlt: "Worshippers praying in rows in the main hall",
  },
  {
    id: "donate",
    label: "Donate",
    description: "Give sadaqah or zakat to support the masjid and community",
    href: "#donate",
    icon: "heart",
    color: "#C2410C",
    photo: "/media/photo-m-donate.webp",
    photoAlt: "A hand placing a donation in a box",
  },
  {
    id: "programs",
    label: "Programs",
    description: "Halaqahs, classes, the revert program and community events",
    href: "#programs",
    icon: "calendar",
    color: "#1D4ED8",
    photo: "/media/photo-m-programs.webp",
    photoAlt: "A full hall listening to a lecture",
  },
  {
    id: "iqra-academy",
    label: "Iqra Academy",
    description: "Weekend Quran, Arabic and Islamic studies for children",
    href: "#iqra-academy",
    icon: "book",
    color: "#6D28D9",
    photo: "/media/photo-m-iqra.webp",
    photoAlt: "Children studying in a classroom",
  },
  {
    id: "youth",
    label: "Youth",
    description: "Sports, mentoring and activities for young Muslims",
    href: "#youth",
    icon: "users",
    color: "#BE185D",
    photo: "/media/photo-m-youth.webp",
    photoAlt: "Young people playing cricket outdoors",
  },
  {
    id: "contact",
    label: "Contact Us",
    description: "Address, phone, directions and the office",
    href: "#contact",
    icon: "phone",
    color: "#B91C1C",
    photo: "/media/photo-m-contact.webp",
    photoAlt: "The masjid building with its green dome",
  },
]

export const footerLinks = [
  { label: "Contact", href: "#contact" },
  { label: "Volunteer", href: "#volunteer" },
  { label: "Mailing list", href: "#mailing-list" },
  { label: "Le Crystal Manor", href: "#le-crystal-manor" },
  { label: "Accessibility", href: "#accessibility" },
]
