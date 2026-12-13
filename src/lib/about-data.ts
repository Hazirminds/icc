// About and Donate, consolidated from carymasjid.org: /about-us/ (Management), /finance/, /fundraising/,
// /pictures/, /construction-update/ and /key-programs/. Wording kept close to the published text.

export const about = {
  sources: {
    about: "https://www.carymasjid.org/about-us/",
    programs: "https://www.carymasjid.org/key-programs/",
    pictures: "https://www.carymasjid.org/pictures/",
  },
  photo: "/media/about/musalla.webp",
  photoAlt: "The main musalla of the Islamic Center of Cary: blue carpet, arched windows and the mihrab under a skylight",
  background: [
    "The Islamic Center of Cary was established in 2004 by a few people who wanted a place of worship in the Cary, NC vicinity. Later that year, land was purchased to build a masjid as its permanent home.",
    "It is a place of worship open to all Muslims who practice the religion taught by Prophet Muhammad ﷺ and as practiced by the four Khulafah Rashideen. The base practices of the masjid follow Imam Abu Hanifah (RA). The masjid also focuses on the spiritual part of Islam for excellence in worship, known as Ihsaan.",
  ],
  invite: "We invite you to visit us and meet new friends at our masjid.",
  /** The story above, broken into points for easy reading */
  storyPoints: [
    { title: "Founded in 2004", text: "By a few people who wanted a place of worship in Cary." },
    { title: "A permanent home", text: "Land was bought the same year to build the masjid." },
    { title: "Open to all Muslims", text: "Following the religion taught by Prophet Muhammad ﷺ, as practiced by the four Khulafah Rashideen." },
    { title: "Hanafi practice", text: "The masjid's base practices follow Imam Abu Hanifah (RA)." },
    { title: "A focus on Ihsaan", text: "The spiritual side of Islam: excellence in worship." },
  ],
  governance: {
    text: "The ICC governance process is based on the foundations and guidance in the Quran and the practices observed by Prophet Muhammad ﷺ and the Khulafah Rashideen.",
    docs: [
      { label: "The Spiritual Foundation of the ICC Governance", href: "https://carymasjid.org/site/assets/files/1032/the-spiritual-foundation-of-the-iac-governance1.pdf" },
      { label: "The ICC Governance Highlights", href: "https://carymasjid.org/site/assets/files/1032/the-iac-governance-highlights1.pdf" },
    ],
  },
  // The published mission, split into its parts.
  mission: [
    { title: "A home for worship", text: "Establish and maintain one or more masjids or Islamic centers for worship and the benefit of Muslims living in Wake County, North Carolina, and nearby." },
    { title: "Community", text: "Establish and support a Muslim community, and strengthen the bonds of brotherhood among all Muslims in the area." },
    { title: "Learning and services", text: "Offer religious classes and discussion forums for children and adults, and help with Islamic marriages and burial services." },
    { title: "Understanding", text: "Promote a better understanding of Islam among Muslims and non-Muslims, and friendly relations with Muslim communities across the USA and the world." },
    { title: "Good neighbors", text: "Promote better citizenship of the Muslim community with its non-Muslim neighbors, near and far." },
  ],
  // Weekly and monthly programs from /key-programs/.
  programs: [
    { title: "Daily Hadith by Br. Tysseer", when: "Every day after Fajr" },
    { title: "Fiqh with Imam Sami", when: "Every Tuesday after Maghrib", poster: "/media/programs/fiqh-imam-sami.webp", w: 900, h: 1164, text: "The Fiqh of purity, prayer and more: a weekly halaqa on the basics of Islam." },
    { title: "The Hanafi Majlis", when: "Every Tuesday at 7:00 pm", poster: "/media/programs/hanafi-majlis.webp", w: 800, h: 1200 },
    { title: "Sister's Dars Halaqah", when: "Every Wednesday at 6:30 pm", poster: "/media/programs/sisters-dars.webp", w: 600, h: 900 },
    { title: "Free sewing lessons by Sr. Abida", when: "Every Wednesday, 11:00 am to 1:30 pm", poster: "/media/programs/sewing-lessons.webp", w: 600, h: 900, text: "Over seven years of free lessons at Cary Masjid." },
    { title: "The 40 Hadith of Imam Nawawi", when: "Thursdays after Maghrib", poster: "/media/programs/40-hadith.webp", w: 900, h: 900 },
    { title: "The Power of Collective Du'a", when: "Every Thursday after Maghrib", poster: "/media/programs/collective-dua.webp", w: 900, h: 900 },
    { title: "Shama'il with Imam Sami", when: "Every Friday after Maghrib", poster: "/media/programs/shamail-imam-sami.webp", w: 900, h: 1164, text: "Love your Prophet ﷺ: a weekly halaqa on Shama'il al-Muhammadiyya." },
    { title: "Sacred Circle", when: "Saturdays at 9:30 am", poster: "/media/programs/sacred-circle.webp", w: 900, h: 900, text: "An analytical study of the Seerah of the Prophet ﷺ and Hanafi Fiqh." },
    { title: "Suhbah Saturdays", when: "Saturdays at 5:00 pm", text: "Reflect on the path to Ihsan through activities, discussions and new connections. For high school and college students." },
    { title: "Q&A by Imam Sami", when: "Every Saturday after Isha" },
    { title: "Zikr of Allah", when: "Every Sunday at 2:00 pm" },
    { title: "Iqra Sunday School", when: "Sundays", href: "/iqra-academy/sunday-school", poster: "/media/programs/iqra-sunday-school.webp", w: 900, h: 506 },
    { title: "Surah Yasin Halaqah", when: "Last Sunday of the month, after Fajr" },
    { title: "Revert Program", when: "Last Wednesday of the month, 6:30 pm", href: "/revert-and-interfaith", poster: "/media/programs/revert-program.webp", w: 900, h: 1165 },
  ] as { title: string; when: string; href?: string; poster?: string; w?: number; h?: number; text?: string }[],
  // Videos from /pictures/ and /construction-update/, oldest first.
  videos: [
    { id: "z4IJb8BCo_I", title: "New Cary Masjid construction: fundraising 2020", year: "2020" },
    { id: "WHt_CotZcRY", title: "Cary Masjid construction update, August 2021", year: "2021" },
    { id: "7WypaGxjgQo", title: "Cary Masjid walkthrough", year: "Today" },
  ],
}

export const donate = {
  sources: { finance: "https://www.carymasjid.org/finance/", fundraising: "https://www.carymasjid.org/fundraising/" },
  ayah: {
    arabic: "إِنَّ الْمُصَّدِّقِينَ وَالْمُصَّدِّقَاتِ وَأَقْرَضُوا اللَّهَ قَرْضًا حَسَنًا يُضَاعَفُ لَهُمْ وَلَهُمْ أَجْرٌ كَرِيمٌ",
    english: "Surely those men who give Sadaqah and those women who give Sadaqah and have advanced a good loan to Allah, for them it will be multiplied, and for them there is a noble reward.",
    ref: "al-Hadid 57:18",
  },
  hadith: {
    english:
      "When a person dies, his deeds come to an end except for three: Sadaqah Jariyah (a continuous charity), or knowledge from which benefit is gained, or a righteous child who prays for him.",
    ref: "Muslim",
  },
  jariyahLead: "Sadaqah jariyah is giving that keeps on giving. When you help build a masjid, your reward continues for as long as others benefit:",
  jariyahPoints: ["Every prayer prayed in it", "Every word of Quran and Hadith learned there", "Every act of benefit to the people"],
  jariyah:
    "Sadaqah jariyah is an act of giving that keeps on giving. Among these is taking part in building a masjid: your reward continues for as long as others benefit, for every prayer, every word of Quran and Hadith learned, and every act of benefit to the people.",
  invite: "Please join us in building the House of Allah (SWT) and help with your donations, your time and your skills.",
  byCategory: "https://us.mohid.co/nc/raleigh/cary/masjid/online/donation/",
  zelle: "donations@carymasjid.org",
  venmo: "https://account.venmo.com/u/Cary-Masjid",
  venmoHandle: "@Cary-Masjid",
  paypalMe: "http://paypal.me/CaryMasjid",
  paypalDonate: "https://www.paypal.com/donate/?hosted_button_id=MSCQYVDJTP2AU",
  patrons: "https://chat.whatsapp.com/GxARwt833cZ6TAdeDTUnaC",
  youth: "https://us.mohid.co/nc/raleigh/cary/masjid/online/donation/index/22",
  dinner: {
    buttonId: "6PH46HQGJYSBY",
    tickets: [
      { id: "Adult (16 and up)", label: "Adult", ages: "16 and up", price: 35 },
      { id: "Kids (6-15)", label: "Kids", ages: "6 to 15", price: 10 },
    ],
  },
}
