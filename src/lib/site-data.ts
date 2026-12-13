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

// From carymasjid.org on Monday, December 7, 2026. The live site will read the masjid's daily timetable.
export const prayerDate = "Monday, December 7, 2026"
export const sunrise = "07:11"

export const prayers: Prayer[] = [
  { key: "fajr", name: "Fajr", arabic: "الفجر", adhan: "05:40", iqamah: "06:15" },
  { key: "dhuhr", name: "Dhuhr", arabic: "الظهر", adhan: "12:07", iqamah: "13:30" },
  { key: "asr", name: "Asr", arabic: "العصر", adhan: "15:23", iqamah: "15:45" },
  { key: "maghrib", name: "Maghrib", arabic: "المغرب", adhan: "17:05", iqamah: "17:05" },
  { key: "isha", name: "Isha", arabic: "العشاء", adhan: "18:32", iqamah: "20:00" },
]

/** Monthly prayer schedule (PDF) published by the masjid. */
export const scheduleUrl = "https://www.carymasjid.org/wp-content/uploads/2026/12/Carysalat-2026-1.pdf"
export const liveUrl = "https://tinyurl.com/icc1155live"

// Each shift has its own khateeb and topic. (This week carymasjid.org lists the same topic for all three.)
export const jummah = [
  { shift: "1st shift", lecture: "12:00", prayer: "12:30", speaker: "Sh Manzarul Islam", topic: "Love of Rasulullah ﷺ and Following His Sunnah" },
  { shift: "2nd shift", lecture: "13:15", prayer: "13:45", speaker: "Br Shakil Ahmed", topic: "Love of Rasulullah ﷺ and Following His Sunnah" },
  { shift: "3rd shift", lecture: "14:30", prayer: "14:50", speaker: "Sh Sami Kocak", topic: "Love of Rasulullah ﷺ and Following His Sunnah" },
]

export const app = {
  name: "Cary Masjid",
  ios: "https://apps.apple.com/us/app/cary-masjid/id6727005067",
  android: "https://play.google.com/store/apps/details?id=com.al3ata.carymasjid",
}

export const imam = {
  name: "Imam Sami Kocak",
  photo: "/media/imam.webp",
  /** The same biography as `bio`, broken into steps for easy reading on the About page. */
  journey: [
    { icon: "school", place: "Turkey", when: "Born 1971", text: "Islamic middle and high school, training as an Imam and Khateeb while already serving in masjids." },
    { icon: "university", place: "Al-Azhar University, Cairo", when: "Egypt", text: "Degree in Shariah and Islamic Law, teaching Arabic and Islamic subjects to students from many countries." },
    { icon: "teach", place: "Bosnia and Herzegovina and Albania", when: "12 years", text: "Instructor of Islamic Studies, and later a manager." },
    { icon: "community", place: "United States", when: "Since 2009", text: "Helped establish youth and cultural centers for new generations, and served as Imam and Khateeb in several masjids." },
    { icon: "book", place: "Today", when: "Cary Masjid", text: "Studying for a Master's in Islamic Chaplaincy at Hartford International University. One published book and several translated articles." },
  ],
  languages: ["English", "Turkish", "Arabic", "Albanian", "Bosnian"],
  bio: [
    "Imam Sami Kocak was born in Turkey in 1971. He attended Islamic middle and high school in Turkey to complete his Imam and Khateeb education while he was performing as an Imam and Khateeb in different masjids and organizations in Turkey.",
    "He then went to Egypt to complete his undergraduate degree in Shariah and Islamic Law from Al-Azhar University in Cairo, where he also taught Arabic and other Islamic subjects to new students from different countries.",
    "After Al-Azhar, he was invited to Bosnia and Herzegovina and Albania as an instructor of Islamic Studies, and worked there as an instructor and manager for twelve years.",
    "After arriving in the US in 2009, he helped establish youth and cultural centers to build and preserve American Muslim identity among new generations in different states, and served as Imam and Khateeb in different masjids for five years.",
    "He has one published book and several articles translated into different languages, and is doing his Master's in Islamic Chaplaincy at Hartford International University. Besides English, he speaks Turkish, Arabic, Albanian and Bosnian.",
  ],
}

