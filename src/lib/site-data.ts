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

