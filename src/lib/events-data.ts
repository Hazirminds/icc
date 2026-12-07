// Events copied from https://www.carymasjid.org/our-events/ (160 events), with posters saved to /public/media/events.
// Titles, dates, times and descriptions are exactly as published on the masjid's site. Generated; do not edit by hand.

export type EventCategory = "masjid" | "iqra" | "youth" | "brothers" | "sisters"

export type MasjidEvent = {
  id: string
  title: string
  /** date text as shown on carymasjid.org */
  when: string
  /** ISO dates */
  start: string
  end: string | null
  time: string | null
  excerpt: string
  image: string | null
  /** the event's page on carymasjid.org */
  url: string
  categories: EventCategory[]
}

export const EVENT_CATEGORIES: { id: EventCategory; label: string }[] = [
  { id: "masjid", label: "Cary Masjid" },
  { id: "iqra", label: "Iqra School" },
  { id: "youth", label: "ICC Youth" },
  { id: "brothers", label: "ICC Brothers" },
  { id: "sisters", label: "ICC Sisters" },
]

export const events: MasjidEvent[] = [
  {
    "id": "7067",
    "title": "Mehfil-e Hamd-o-Naat",
    "when": "October 17 @ 3:00 pm - 5:00 pm",
    "start": "2026-10-17",
    "end": null,
    "time": "3:00 pm – 5:00 pm",
    "excerpt": "",
    "image": "/media/events/7067.webp",
    "url": "https://www.carymasjid.org/event/mehfil-e-hamd-o-naat/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "7072",
    "title": "Meet Senator Haseeb Fatmi – NC Dist. 18",
    "when": "October 16 @ 7:00 pm - 8:00 pm",
    "start": "2026-10-16",
    "end": null,
    "time": "7:00 pm – 8:00 pm",
    "excerpt": "",
    "image": "/media/events/7072.webp",
    "url": "https://www.carymasjid.org/event/meet-senator-haseeb-fatmi-nc-dist-18/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "7053",
    "title": "Sciences of the heart",
    "when": "October 3 @ 7:00 pm - 10:00 pm",
    "start": "2026-10-03",
    "end": null,
    "time": "7:00 pm – 10:00 pm",
    "excerpt": "",
    "image": "/media/events/7053.webp",
    "url": "https://www.carymasjid.org/event/sciences-of-the-heart/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "7057",
    "title": "Ihsan Fellowship Event Calendar",
    "when": "October 2 @ 1:00 pm",
    "start": "2026-10-02",
    "end": null,
    "time": "1:00 pm",
    "excerpt": "",
    "image": "/media/events/7057.webp",
    "url": "https://www.carymasjid.org/event/ihsan-fellowship-event-calendar/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6238",
    "title": "ICC Seerah Competition",
    "when": "September 19 @ 1:30 pm - 2:30 pm",
    "start": "2026-09-19",
    "end": null,
    "time": "1:30 pm – 2:30 pm",
    "excerpt": "Assalamu Alaikum wa Rahmatullahi wa Barakatuh, Allah (swt) says in the Quran what can be translated as, “Indeed in the Messenger of Allah, you have an excellent example to follow for him who hopes in Allah and the Last Day and remembers Allah much” (Quran 33:21). It is with great…",
    "image": "/media/events/6238.webp",
    "url": "https://www.carymasjid.org/event/icc-seerah-competition/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5042",
    "title": "Sunday School",
    "when": "September 13, 2026 @ 10:00 am - June 6, 2027 @ 10:00 am",
    "start": "2026-09-13",
    "end": "2027-06-06",
    "time": "10:00 am – 10:00 am",
    "excerpt": "On behalf of Cary Masjid, we welcome you to IQRA SUNDAY SCHOOL 2026-27 We encourage you to join us in efforts to adorn the young generation with Islamic education. We pray that Allah(SWT) gives us the ability to deliver authentic and quality knowledge about our Deen. To be eligible for…",
    "image": "/media/events/5042.webp",
    "url": "https://www.carymasjid.org/event/sunday-school/",
    "categories": [
      "masjid",
      "iqra"
    ]
  },
  {
    "id": "6659",
    "title": "IQRA academy is hiring",
    "when": "August 17",
    "start": "2026-08-17",
    "end": null,
    "time": null,
    "excerpt": "📚 Iqra Academy is Hiring! 🌟 Join Our Inspiring Team of Educators 🌟 ⸻ Position: Elementary/Middle School ELA Teacher Grades: 2nd – 8th Location: Cary, NC Start Date: August 17, 2026 ⸻ Who We Are: Iqra Academy is a nurturing Islamic school committed to academic excellence and strong moral character.…",
    "image": "/media/events/6659.webp",
    "url": "https://www.carymasjid.org/event/iqra-academy-is-hiring/",
    "categories": [
      "masjid",
      "iqra"
    ]
  },
  {
    "id": "7017",
    "title": "Living Islam Series (Every Tuesday after Maghrib)",
    "when": "June 16 @ 9:00 pm - June 17 @ 10:00 pm",
    "start": "2026-06-16",
    "end": "2026-06-17",
    "time": "9:00 pm – 10:00 pm",
    "excerpt": "",
    "image": "/media/events/7017.webp",
    "url": "https://www.carymasjid.org/event/living-islam-series-every-tuesday/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5153",
    "title": "ICC Summer Camp",
    "when": "June 15 @ 9:30 am - July 16 @ 2:00 pm",
    "start": "2026-06-15",
    "end": "2026-07-16",
    "time": "9:30 am – 2:00 pm",
    "excerpt": "Assalaamu alaikum Respected Parents,beloved students. The long-awaited Cary Masjid Summer School is just around the corner! This program offers students a wonderful opportunity to: •Build strong bonds of brotherhood and sisterhood •Enjoy engaging activities and weekly field trips •Learn from highly qualified teachers Program Details: •Dates: June 16 – July…",
    "image": "/media/events/5153.webp",
    "url": "https://www.carymasjid.org/event/iccsummercamp/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "7007",
    "title": "Shaikh Umair Haseeb",
    "when": "June 6 @ 1:30 pm",
    "start": "2026-06-06",
    "end": null,
    "time": "1:30 pm",
    "excerpt": "",
    "image": "/media/events/7007.webp",
    "url": "https://www.carymasjid.org/event/shaikh-umair-haseeb/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "7004",
    "title": "Meat Drive",
    "when": "May 27 @ 8:00 am - 5:00 pm",
    "start": "2026-05-27",
    "end": null,
    "time": "8:00 am – 5:00 pm",
    "excerpt": "For details please see the poster below:",
    "image": "/media/events/7004.webp",
    "url": "https://www.carymasjid.org/event/meat-drive/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6612",
    "title": "ICC Quran Competition (Sat, May 23rd at 1:30 PM)",
    "when": "May 23 @ 1:30 pm - 4:00 pm",
    "start": "2026-05-23",
    "end": null,
    "time": "1:30 pm – 4:00 pm",
    "excerpt": "Assalamu Alaikum wa Rahmatullahi wa Barakatuh, We’re excited to announce the ICC Annual Qur’an Competition taking place on May 23rd at 1:30 PM! 👥 Eligibility: Ages 7–27 📅 Registration deadline: May 20th 📝 Please use the registration link below to sign up. Register Here We encourage all eligible participants to…",
    "image": "/media/events/6612.webp",
    "url": "https://www.carymasjid.org/event/icc-quran-competition-sat-may-31st-at-130-pm/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6783",
    "title": "Young Explorers",
    "when": "May 1 @ 6:30 pm - June 12 @ 8:30 pm",
    "start": "2026-05-01",
    "end": "2026-06-12",
    "time": "6:30 pm – 8:30 pm",
    "excerpt": "Cary masjid educational team offer a very special program for boys and girls aged 8–13, delivered through a customized curriculum and activities that both strengthens their Islamic knowledge and identity and provides character education, guided by dedicated mentors. Due to limited availability, we encourage you to register as soon as…",
    "image": "/media/events/6783.webp",
    "url": "https://www.carymasjid.org/event/young-explorers/",
    "categories": [
      "masjid",
      "iqra"
    ]
  },
  {
    "id": "6806",
    "title": "ICC Fundraising Dinner 2026",
    "when": "February 14 @ 4:30 pm - 8:00 pm",
    "start": "2026-02-14",
    "end": null,
    "time": "4:30 pm – 8:00 pm",
    "excerpt": "Alhamdulillah Allah SWT has blessed us with a great masjid. Let’s make it an excellent place of worship and center. Join us on Saturday, February 14th at 4:30pm for our annual fundraising dinner, featuring special guest speaker, Shaikh Hasan Abunar. For tickets, click here, or contact the representatives on the…",
    "image": "/media/events/6806.webp",
    "url": "https://www.carymasjid.org/event/icc-fundraising-dinner-2026/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6839",
    "title": "The night of the 15th of Sha‘ban",
    "when": "February 2 @ 8:00 am - 5:00 pm",
    "start": "2026-02-02",
    "end": null,
    "time": "8:00 am – 5:00 pm",
    "excerpt": "Assalaamu Alaikum Sun, Feb 1st is the 14th of Sha‘ban, and Mon, Feb 2nd evening marks the night of the 15th of Sha‘ban. The night of the 15th of Sha‘ban is considered the second most virtuous night after Laylat al-Qadr. In authentic hadiths, our beloved Prophet Muhammad (peace and blessings…",
    "image": "/media/events/6839.webp",
    "url": "https://www.carymasjid.org/event/6839/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6822",
    "title": "Cary Masjid will reopen Mon, Feb 2nd at noon",
    "when": "February 2",
    "start": "2026-02-02",
    "end": null,
    "time": null,
    "excerpt": "Assalamu alaikum, Cary Masjid will reopen tomorrow, Monday, 2/2 at noon for its daily normal prayers and other activities. Please use caution and discretion when traveling to the masjid in the wake of low temperatures and danger of black ice.",
    "image": "/media/events/6822.webp",
    "url": "https://www.carymasjid.org/event/masjid-closed-until-further-notice/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6811",
    "title": "Joint effort between Islamic Center of Cary (ICC) and Islamic Center of Morrisville (ICM)",
    "when": "January 16",
    "start": "2026-01-16",
    "end": null,
    "time": null,
    "excerpt": "Islamic Center of Cary (ICC) and the Islamic Center of Morrisville (ICM) are beginning a joint effort to promote Ihsan — excellence in faith, character, and worship across both Masajid. This is not a merger. Both Masajid will remain fully independent organizations, with their own administration and identity. But for…",
    "image": "/media/events/6811.webp",
    "url": "https://www.carymasjid.org/event/joint-effort-between-islamic-center-of-cary-icc-and-islamic-center-of-morrisville-icm/",
    "categories": [
      "masjid",
      "iqra"
    ]
  },
  {
    "id": "6279",
    "title": "Meet Your Muslim Neighbor!",
    "when": "November 8, 2025 @ 1:30 pm - 3:30 pm",
    "start": "2025-11-08",
    "end": null,
    "time": "1:30 pm – 3:30 pm",
    "excerpt": "Dear Triangle Neighbors and Friends, The Islamic Center of Cary warmly invites you to our annual Meet Your Muslim Neighbor (MYMN) event on Saturday, November 8th, 2025! This special afternoon is dedicated to connecting with our local community and fostering understanding among our diverse faith groups. We are also thrilled…",
    "image": "/media/events/6279.webp",
    "url": "https://www.carymasjid.org/event/meet-your-muslim-neighbor/",
    "categories": [
      "masjid",
      "iqra"
    ]
  },
  {
    "id": "6767",
    "title": "Sudan Spotlight – 4:30 PM to 8:00 PM",
    "when": "November 2, 2025 @ 4:30 pm - 8:00 pm",
    "start": "2025-11-02",
    "end": null,
    "time": "4:30 pm – 8:00 pm",
    "excerpt": "Want to learn more about Sudanese culture or educate yourself on the war in Sudan? The Sudanese Youth Network and Cary Masjid Youth invites you to Sudan Spotlight—an evening of advocacy, culture, and community on Sunday, Nov 2nd from 4:30–8:00pm at the Islamic Center of Cary Banquet Hall. The event…",
    "image": "/media/events/6767.webp",
    "url": "https://www.carymasjid.org/event/sudan-spotlight-430-pm-to-800-pm/",
    "categories": [
      "masjid",
      "youth",
      "iqra"
    ]
  },
  {
    "id": "5405",
    "title": "October 29th: Revert Program",
    "when": "October 29, 2025 @ 6:30 pm - 8:00 pm",
    "start": "2025-10-29",
    "end": null,
    "time": "6:30 pm – 8:00 pm",
    "excerpt": "",
    "image": "/media/events/5405.webp",
    "url": "https://www.carymasjid.org/event/october-25th-revert-program/",
    "categories": [
      "masjid",
      "iqra"
    ]
  },
  {
    "id": "6739",
    "title": "Muslim Community Potluck Brunch Picnic",
    "when": "October 12, 2025 @ 10:30 am - 12:30 pm",
    "start": "2025-10-12",
    "end": null,
    "time": "10:30 am – 12:30 pm",
    "excerpt": "RSVP here",
    "image": "/media/events/6739.webp",
    "url": "https://www.carymasjid.org/event/muslim-community-potluck-brunch-picnic/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6710",
    "title": "JASHNE EID-E-MILAD-UN-NABI",
    "when": "September 14, 2025 @ 4:30 pm",
    "start": "2025-09-14",
    "end": null,
    "time": "4:30 pm",
    "excerpt": "",
    "image": "/media/events/6710.webp",
    "url": "https://www.carymasjid.org/event/jashne-eid-e-milad-un-nabi/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6713",
    "title": "Universal Mercy",
    "when": "September 6, 2025 @ 7:30 pm - 9:30 pm",
    "start": "2025-09-06",
    "end": null,
    "time": "7:30 pm – 9:30 pm",
    "excerpt": "",
    "image": "/media/events/6713.webp",
    "url": "https://www.carymasjid.org/event/universal-mercy/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6665",
    "title": "Tribute to Allama Iqbal",
    "when": "July 26, 2025 @ 6:30 pm - 8:30 pm",
    "start": "2025-07-26",
    "end": null,
    "time": "6:30 pm – 8:30 pm",
    "excerpt": "Join us for a wonderful program as a tribute to our beloved poet Allama Iqbal. Visiting scholar Hasan Ismail will be reciting Iqbal’s poems and will provide a lecture on Iqbal, Shairi, and Millat-e-Islamia from Asr to Maghrib in the Cary Masjid Banquet Hall on Saturday, July 26th.",
    "image": "/media/events/6665.webp",
    "url": "https://www.carymasjid.org/event/tribute-to-allama-iqbal/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6669",
    "title": "Family Quran Night",
    "when": "July 19, 2025 @ 8:30 pm - 10:00 pm",
    "start": "2025-07-19",
    "end": null,
    "time": "8:30 pm – 10:00 pm",
    "excerpt": "🌙✨ Family Quran Night ✨🌙 Join us Saturday, July 19 after Maghrib for a spiritually uplifting evening at the Islamic Center of Cary (ICC)! Experience the beauty of the Quran with heart-touching recitations and inspiring reflections by renowned scholars and Qaris. 🗓️ Date: Saturday, July 19 ⏰ Time: 8:30 PM…",
    "image": "/media/events/6669.webp",
    "url": "https://www.carymasjid.org/event/family-quran-night/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6656",
    "title": "Interfaith Evening of Remembrance &#038; Prayer",
    "when": "July 17, 2025 @ 6:30 pm - 8:00 pm",
    "start": "2025-07-17",
    "end": null,
    "time": "6:30 pm – 8:00 pm",
    "excerpt": "Interfaith Evening of Remembrance & Prayer Thursday, July 17, 2025 | 6:30 PM Islamic Center of Cary | 1155 W Chatham St, Cary, NC 27511 The Islamic Center of Cary invites the entire community to an Interfaith Evening of Remembrance, Prayer, and Unity in response to the recent flood tragedies…",
    "image": "/media/events/6656.webp",
    "url": "https://www.carymasjid.org/event/interfaith-evening-of-remembrance-prayer/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6634",
    "title": "Night of Ibadah",
    "when": "June 4, 2025 @ 10:15 pm",
    "start": "2025-06-04",
    "end": null,
    "time": "10:15 pm",
    "excerpt": "Night of Ibadah at Cary Masjid",
    "image": "/media/events/6634.webp",
    "url": "https://www.carymasjid.org/event/night-of-ibadah/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6072",
    "title": "ICC Hajj Workshop",
    "when": "May 4, 2025 @ 11:00 am - 3:00 pm",
    "start": "2025-05-04",
    "end": null,
    "time": "11:00 am – 3:00 pm",
    "excerpt": "Join us on May 2nd from 11am for a workshop providing guidance for leaving for Hajj! Presented by Br. Shakil Ahmed, Sh. Sami Kocak, and a wonderful panel of brothers and sisters with recent Hajj experience. You will also receive a free detailed Hajj guide and a short Hajj guide…",
    "image": "/media/events/6072.webp",
    "url": "https://www.carymasjid.org/event/icc-hajj-workshop/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6593",
    "title": "Youth Ice Cream Social",
    "when": "April 19, 2025 @ 6:30 pm - 8:30 pm",
    "start": "2025-04-19",
    "end": null,
    "time": "6:30 pm – 8:30 pm",
    "excerpt": "Assalamu Alaikum everyone! Get ready for a sweet time — Cary Masjid Youth Committee is hosting an Ice Cream Social and you’re invited! Come chill with us, meet new friends, and build community — all over some delicious ice cream 🍦🍨 — featuring a special talk by Br. Selim Kandil!…",
    "image": "/media/events/6593.webp",
    "url": "https://www.carymasjid.org/event/youth-ice-cream-social/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "6587",
    "title": "ICC Youth Shawwal Iftar Event",
    "when": "April 13, 2025 @ 7:45 pm",
    "start": "2025-04-13",
    "end": null,
    "time": "7:45 pm",
    "excerpt": "Assalamu alaykum! You’re invited to a beautiful evening of food, faith, and fellowship at the Shawwal Youth Iftar — featuring a special talk by Yasmin Mogahed! Get ready for an unforgettable night filled with inspiration, good vibes, and delicious food! ✨🍽️🤍 ICC Youth Shawwal Iftar Event – 4/13/25 Date: Sunday,…",
    "image": "/media/events/6587.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-shawwal-iftar-event/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "6517",
    "title": "Moon Sighting",
    "when": "February 28, 2025",
    "start": "2025-02-28",
    "end": null,
    "time": null,
    "excerpt": "Alhamdulillah, the moon has been sighted for the first time ever from the Cary Masjid Parking Lot! Confirmed and witnessed by our Imam Sami! Featured image: The moon sighting from Br. Irfan Malik in Cary!",
    "image": "/media/events/6517.webp",
    "url": "https://www.carymasjid.org/event/moon-sighting-2/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6360",
    "title": "ICC Fundraising Dinner 2025",
    "when": "February 22, 2025 @ 5:00 pm - 8:00 pm",
    "start": "2025-02-22",
    "end": null,
    "time": "5:00 pm – 8:00 pm",
    "excerpt": "Alhamdulillah Allah SWT has blessed us with a great masjid. Let’s make it an excellent place of worship and center. Join us on Saturday, February 22nd at 5pm for our annual fundraising dinner, featuring special guest speaker, Shaikh Abdool Raoof. For tickets, click here, or contact the representatives on the…",
    "image": "/media/events/6360.webp",
    "url": "https://www.carymasjid.org/event/icc-fundraising-dinner/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6372",
    "title": "The World Future: AI",
    "when": "February 16, 2025 @ 6:00 pm - 9:00 pm",
    "start": "2025-02-16",
    "end": null,
    "time": "6:00 pm – 9:00 pm",
    "excerpt": "Assalamualaikum our beloved community. Inviting all professionals (young, experienced or in between) to join us at Cary Masjid in February: 🗓️ Sunday, Feb 16th ⏰ 6 PM 📍 1155 W Chatham St, Cary, NC 🎤 Brother Ibrahim Okuyucu, Engineering Director at Open AI will be giving a presentation on current…",
    "image": "/media/events/6372.webp",
    "url": "https://www.carymasjid.org/event/6372/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6436",
    "title": "Revert Program Iftar",
    "when": "February 13, 2025 @ 5:30 pm - 7:30 pm",
    "start": "2025-02-13",
    "end": null,
    "time": "5:30 pm – 7:30 pm",
    "excerpt": "Gather with family, friends, and neighbors for a blessed Iftar, a time of unity, reflection, and gratitude, sharing in the joy of breaking fast with delicious meals and heartfelt fellowship.",
    "image": "/media/events/6436.webp",
    "url": "https://www.carymasjid.org/event/revert-program-iftar/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6432",
    "title": "Night of Half Shaban",
    "when": "February 13, 2025 @ 7:00 pm - 10:00 pm",
    "start": "2025-02-13",
    "end": null,
    "time": "7:00 pm – 10:00 pm",
    "excerpt": "Join Cary masjid tonight for the night of half Shaban. Come with friends and family for a night of ibadah!",
    "image": "/media/events/6432.webp",
    "url": "https://www.carymasjid.org/event/night-of-half-shaban/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6378",
    "title": "Get To Know Your Imam",
    "when": "January 31, 2025 @ 5:30 pm - 9:00 pm",
    "start": "2025-01-31",
    "end": null,
    "time": "5:30 pm – 9:00 pm",
    "excerpt": "Get to know the man behind the mic. Join us for an unforgettable conversation! Life lessons, wisdom, and laughs. Snacks and drinks will be provided. RSVP here",
    "image": "/media/events/6378.webp",
    "url": "https://www.carymasjid.org/event/get-to-know-your-imam/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "6382",
    "title": "Israa and Miraaj",
    "when": "January 27, 2025 @ 7:00 pm - 10:00 pm",
    "start": "2025-01-27",
    "end": null,
    "time": "7:00 pm – 10:00 pm",
    "excerpt": "Cary Masjid invites you and your family to Ibadah Night for Israa and Mi’raaj at ICC! Join us for a spiritual night of ibadah on Monday, January 27th!",
    "image": "/media/events/6382.webp",
    "url": "https://www.carymasjid.org/event/israa-and-miraaj/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6364",
    "title": "ICC Youth Bonfire",
    "when": "January 17, 2025 @ 5:30 pm - 8:30 pm",
    "start": "2025-01-17",
    "end": null,
    "time": "5:30 pm – 8:30 pm",
    "excerpt": "Join ICC Youth for their open house bonfire on January 17th, 2025 at 5:30 PM. Come learn about the new youth program from brothers and sisters aged 13+. Parents requested to attend. Register here.",
    "image": "/media/events/6364.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-bonfire/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "6318",
    "title": "Special Guest Speaker: Imam Zaid Shakir",
    "when": "December 7, 2024 @ 4:00 pm - 6:00 pm",
    "start": "2024-12-07",
    "end": null,
    "time": "4:00 pm – 6:00 pm",
    "excerpt": "Join ICC for a lecture with Imam Zaid Shakir as he discusses the pursuit for Ihsaan, Perfection, and Excellence! All brothers and sisters are welcome. Light refreshments will be provided.",
    "image": "/media/events/6318.webp",
    "url": "https://www.carymasjid.org/event/special-guest-speaker-imam-zaid-shakir/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6295",
    "title": "Muslim Artists of NC – 4th Annual Art Fest!",
    "when": "November 2, 2024 @ 12:00 pm - 5:00 pm",
    "start": "2024-11-02",
    "end": null,
    "time": "12:00 pm – 5:00 pm",
    "excerpt": "Join us for a day of creativity, community, and celebration at the Muslim Artists of NC’s 4th Annual Art Fest! This event brings together stunning art, hands-on activities, delicious food for all ages and much more! Don’t miss out on this unforgettable experience! It is happening inshaAllah on Saturday, November…",
    "image": "/media/events/6295.webp",
    "url": "https://www.carymasjid.org/event/muslim-artists-of-nc-4th-annual-art-fest/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6290",
    "title": "ICC Revert Picnic",
    "when": "October 13, 2024 @ 3:00 pm - 7:00 pm",
    "start": "2024-10-13",
    "end": null,
    "time": "3:00 pm – 7:00 pm",
    "excerpt": "Join the ICC Revert Program on October 13 at 3pm for a potluck and good conversations. Feel free to invite your reverted brothers and sisters. Join us at Bond Park for Social Hour, questions in a Kuffi, and your speaker, Imam Sami.",
    "image": "/media/events/6290.webp",
    "url": "https://www.carymasjid.org/event/icc-revert-picnic-3/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6284",
    "title": "Special Guest Speaker: Hazrat Allama Mufti Muhammad Abu Baker Shazli Saheb!",
    "when": "October 11, 2024 @ 6:00 pm - 8:00 pm",
    "start": "2024-10-11",
    "end": null,
    "time": "6:00 pm – 8:00 pm",
    "excerpt": "Bring your family and join Islamic Center of Cary on Friday, October 11th at 6pm as we welcome special guest: Hazrat Allama Mufti Muhammad Abu Baker Shazli Saheb!",
    "image": "/media/events/6284.webp",
    "url": "https://www.carymasjid.org/event/special-guest-speaker-hazrat-allama-mufti-muhammad-abu-baker-shazli-saheb/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6270",
    "title": "ICC Revert Picnic",
    "when": "September 22, 2024 @ 3:00 pm - 7:00 pm",
    "start": "2024-09-22",
    "end": null,
    "time": "3:00 pm – 7:00 pm",
    "excerpt": "Join the ICC Revert Program on September 22 at 3pm for a potluck and good conversations. Feel free to invite your reverted brothers and sisters. Join us at Bond Park for Social Hour, questions in a Kuffi, and your speaker, Imam Sami.",
    "image": "/media/events/6270.webp",
    "url": "https://www.carymasjid.org/event/icc-revert-picnic-2/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6253",
    "title": "ICC Seerah Conference",
    "when": "September 14, 2024 @ 6:30 pm - 8:00 pm",
    "start": "2024-09-14",
    "end": null,
    "time": "6:30 pm – 8:00 pm",
    "excerpt": "Join ICC on Saturday, September 14th for our Seerah Conference! Ft. Dr. Sh. Hassan Lachheb, Dr. Khalid Shahu, Qari Sh. Ezzat Sayed Rashid, and Sh. Sami Kocak!",
    "image": "/media/events/6253.webp",
    "url": "https://www.carymasjid.org/event/icc-seerah-conference/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6256",
    "title": "Witnessing an Atrocity: Live Testimony with Dr. Ayaz Pathan",
    "when": "August 30, 2024 @ 8:00 pm - 10:00 pm",
    "start": "2024-08-30",
    "end": null,
    "time": "8:00 pm – 10:00 pm",
    "excerpt": "Cary Masjid invites you to join Dr. Ayaz Pathan share his firsthand experience through Gaza. Dr. Ayaz, a U.S. born and raised board certified emergency room physician, has been in our community for many decades. Come hear about his journey and work in Gaza.",
    "image": "/media/events/6256.webp",
    "url": "https://www.carymasjid.org/event/witnessing-an-atrocity-live-testimony-with-dr-ayaz-pathan/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6228",
    "title": "ICC Revert Picnic",
    "when": "August 18, 2024 @ 3:00 pm - 7:00 pm",
    "start": "2024-08-18",
    "end": null,
    "time": "3:00 pm – 7:00 pm",
    "excerpt": "Join the ICC Revert Program on August 18 at 3pm for a BBQ and good conversations. Feel free to invte your reverted brothers and sisters. Join us at Bond Park for Social Hour, questions in a Kuffi, and your speaker, Imam Sami.",
    "image": "/media/events/6228.webp",
    "url": "https://www.carymasjid.org/event/icc-revert-picnic/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6241",
    "title": "Brother’s Hikmah Halaqah",
    "when": "August 11, 2024 @ 3:00 pm - 4:30 pm",
    "start": "2024-08-11",
    "end": null,
    "time": "3:00 pm – 4:30 pm",
    "excerpt": "Join the ICC Brothers on August 11 at 3pm for the Hikmah Halaqa series. This week, we will have a discussion on the inner and outer self. This series is open to brothers of all ages. For questions, please contact Br. Arbaz @ 919-760-9115. To sign up, click here!",
    "image": "/media/events/6241.webp",
    "url": "https://www.carymasjid.org/event/brothers-hikmah-halaqah-5/",
    "categories": [
      "masjid",
      "brothers",
      "youth"
    ]
  },
  {
    "id": "6210",
    "title": "Sister’s Quran and Chai",
    "when": "August 4, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-08-04",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on August 4th after Dhuhr prayer for the next session of our Quran and Chai series! Sr. Hibah will be discussing Surah Al-Muzzammil. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To sign up, click here!",
    "image": "/media/events/6210.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-14/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "6211",
    "title": "Brother’s Hikmah Halaqah",
    "when": "July 28, 2024 @ 3:00 pm - 4:30 pm",
    "start": "2024-07-28",
    "end": null,
    "time": "3:00 pm – 4:30 pm",
    "excerpt": "Join the ICC Brothers on July 28 at 3pm for the Hikmah Halaqa series! Imam Sami will be leading a discussion On Hijra. This series is open to brothers of all ages. For questions, please contact Br. Arbaz @ 919-760-9115. To sign up, click here!",
    "image": "/media/events/6211.webp",
    "url": "https://www.carymasjid.org/event/brothers-hikmah-halaqah-4/",
    "categories": [
      "masjid",
      "brothers",
      "youth"
    ]
  },
  {
    "id": "6178",
    "title": "Brother’s Sports Day",
    "when": "July 21, 2024 @ 7:00 pm - 8:30 pm",
    "start": "2024-07-21",
    "end": null,
    "time": "7:00 pm – 8:30 pm",
    "excerpt": "Join the ICC Brothers on July 21 at 7pm for a fun filled evening of sports and fun! Come out for basketball, beach volleyball, tennis, soccer, and more at the Apex Community Park. This is open to brothers of all ages. For questions, please contact Br. Arbaz @ 919-760-9115. To…",
    "image": "/media/events/6178.webp",
    "url": "https://www.carymasjid.org/event/brothers-sports-day/",
    "categories": [
      "masjid",
      "brothers",
      "youth"
    ]
  },
  {
    "id": "6175",
    "title": "Sister’s Quran and Chai",
    "when": "July 21, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-07-21",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on July 21 after Dhuhr prayer for the next session of our Quran and Chai series! Sr. Hibah will be continuing her discussion on the second half of Surah Al-Waqi’ah. This series is open to sisters of all ages! For questions, please contact Sr. Amira @…",
    "image": "/media/events/6175.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-13/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "6164",
    "title": "ICC Moharram Program",
    "when": "July 20, 2024 @ 6:30 pm - 8:30 pm",
    "start": "2024-07-20",
    "end": null,
    "time": "6:30 pm – 8:30 pm",
    "excerpt": "Join ICC on July 20th for our Moharram program with Shaykh Sami Kocak and Shaykh Omar Mohsin!",
    "image": "/media/events/6164.webp",
    "url": "https://www.carymasjid.org/event/icc-moharram-program/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6160",
    "title": "ICC Sisters Boba N Chai",
    "when": "July 14, 2024 @ 1:00 pm - 3:00 pm",
    "start": "2024-07-14",
    "end": null,
    "time": "1:00 pm – 3:00 pm",
    "excerpt": "Join the ICC Sisters on July 14th at 1pm at Boba N Chai in Cary for a fun afternoon of with the girls and some spiritual reflection. Open to sisters of all ages! Register here!",
    "image": "/media/events/6160.webp",
    "url": "https://www.carymasjid.org/event/icc-sisters-boba-n-chai/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "6171",
    "title": "Brother’s Hikmah Halaqah",
    "when": "July 14, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-07-14",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Brothers on July 14 after Dhuhr prayer for the first session of the Hikmah Halaqa series! Br. Arbaz will be leading a discussion On Vigilance from the Book of Assistance. This series is open to brothers of all ages. For questions, please contact Br. Arbaz @ 919-760-9115.…",
    "image": "/media/events/6171.webp",
    "url": "https://www.carymasjid.org/event/brothers-hikmah-halaqah-3/",
    "categories": [
      "masjid",
      "brothers",
      "youth"
    ]
  },
  {
    "id": "6149",
    "title": "Sister’s Quran and Chai",
    "when": "July 7, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-07-07",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on July 7 after Dhuhr prayer for the next session of our Quran and Chai series! Sr. Hibah will be discussing Surah Al-Qiyamah. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To sign up, click here!",
    "image": "/media/events/6149.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-12/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "6139",
    "title": "Brother’s Hikmah Halaqah",
    "when": "June 30, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-06-30",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Brothers on June 30 after Dhuhr prayer for the first session of the Hikmah Halaqa series! Br. Saqib will be leading a discussion On Intention from the Book of Assistance. This series is open to brothers of all ages. For questions, please contact Br. Arbaz @ 919-760-9115.…",
    "image": "/media/events/6139.webp",
    "url": "https://www.carymasjid.org/event/brothers-hikmah-halaqah-2/",
    "categories": [
      "masjid",
      "brothers",
      "youth"
    ]
  },
  {
    "id": "6113",
    "title": "Eid Ul Adha Prayer",
    "when": "June 17, 2024 @ 7:00 am - 10:00 am",
    "start": "2024-06-17",
    "end": null,
    "time": "7:00 am – 10:00 am",
    "excerpt": "The Islamic Center of Cary will conduct Eid Ul-Adha prayer on Monday, June 17th inshAllah. First shift will congregate at 7:00am, with prayer at 7:30am sharp led by Imam Khaled Shwaiki. Second shift will congregate at 8:30am, with prayer at 9:00am sharp led by Shaykh Sami Kocak. Prayer will take…",
    "image": "/media/events/6113.webp",
    "url": "https://www.carymasjid.org/event/eid-ul-adha-prayer/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6130",
    "title": "ICC Qurbani Meat Drive",
    "when": "June 16, 2024 - June 30, 2024",
    "start": "2024-06-16",
    "end": "2024-06-30",
    "time": null,
    "excerpt": "Eid Al-Adha Qurbani Donation Campaign Feeding all the hungry and needy people Rules: Only clear packets of 2 lbs or smaller each. Bigger packs will be returned. Starts 6/16/24 Contact: Br Musharraf (919)-649-5961 Br. Irfan Siddiqui (919)-264-6111 Br. Shakir Munir (646)-732-8738 Sr. Naghma (919) 903-3071",
    "image": "/media/events/6130.webp",
    "url": "https://www.carymasjid.org/event/icc-qurbani-meat-drive/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6106",
    "title": "ICC Quran Competition Award Ceremony",
    "when": "June 9, 2024 @ 4:30 pm - 6:00 pm",
    "start": "2024-06-09",
    "end": null,
    "time": "4:30 pm – 6:00 pm",
    "excerpt": "Join us on June 9th for the final round of the ICC Quran competition, featuring Quran recitation from the participants followed by an awards ceremony!",
    "image": "/media/events/6106.webp",
    "url": "https://www.carymasjid.org/event/icc-quran-competition-award-ceremony/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6061",
    "title": "Brother’s Hikmah Halaqah",
    "when": "May 19, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-05-19",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Brothers on May 19th after Dhuhr prayer for the first session of the Hikmah Halaqa series! Br. Arbaz will be leading a discussion On Certainty from the Book of Assistance. This series is open to brothers of all ages. For questions, please contact Br. Arbaz @ 919-760-9115.…",
    "image": "/media/events/6061.webp",
    "url": "https://www.carymasjid.org/event/brothers-hikmah-halaqah/",
    "categories": [
      "masjid",
      "brothers",
      "youth"
    ]
  },
  {
    "id": "5923",
    "title": "Quran Competition",
    "when": "May 18, 2024 @ 1:30 pm - 5:00 pm",
    "start": "2024-05-18",
    "end": null,
    "time": "1:30 pm – 5:00 pm",
    "excerpt": "Quran Competition Date Postponed to: May 18th at 1:30pm The Messenger of Allah ﷺ said, \"The best amongst you is the one who learns the Qur’an and teaches it.” (Sahih Al-Bukhari) We are excited to announce the first Annual Quran Competition at the Islamic Center of Cary. Learn more and Register…",
    "image": "/media/events/5923.webp",
    "url": "https://www.carymasjid.org/event/5923/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6055",
    "title": "Sister’s Quran and Chai",
    "when": "May 12, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-05-12",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on May 12th after Dhuhr prayer for the next session of our Quran and Chai series! Sr. Madiha is back and she will be discussing Surah Al-A’la. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To sign…",
    "image": "/media/events/6055.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-11/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "6042",
    "title": "Lecture By: SHAIKH MUHAMMAD BIN YAHYA AL-NINOWY",
    "when": "May 4, 2024 @ 8:30 pm - 10:00 pm",
    "start": "2024-05-04",
    "end": null,
    "time": "8:30 pm – 10:00 pm",
    "excerpt": "Cary Masjid (ICC) and Islamic Center of Morrisville (ICM)are collaborating to bring an auspecious scholar of Islam SHAIKH MUHAMMAD BIN YAHYA AL-NINOWY on the topic of \"Tradition & Modernity: Consolidating Modern & Islamic Science \". Please JOIN with your family for this evening of blessings and knowledge. Insha’Allah.",
    "image": "/media/events/6042.webp",
    "url": "https://www.carymasjid.org/event/6042/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5907",
    "title": "ASH-SHAMAIL AL-MUHAMMADIYYA (Weekend Intensive)",
    "when": "April 27, 2024 @ 10:00 am - April 28, 2024 @ 6:00 pm",
    "start": "2024-04-27",
    "end": "2024-04-28",
    "time": "10:00 am – 6:00 pm",
    "excerpt": "Please register below: ASH-SHAMAIL AL-MUHAMMADIYYA ($30 / person) This program is free for students. If you want to register students in your family, please register them separately using below form: ASH-SHAMAIL AL-MUHAMMADIYYA (FREE for Students only) Frequently Asked Questions (Answered by Tayseer) What is Shama’il? Shama’il is a selection…",
    "image": "/media/events/5907.webp",
    "url": "https://www.carymasjid.org/event/ash-shamail-al-muhammadiyya/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "6007",
    "title": "Cary Masjid Eid Festival",
    "when": "April 20, 2024 @ 2:00 pm - 7:00 pm",
    "start": "2024-04-20",
    "end": null,
    "time": "2:00 pm – 7:00 pm",
    "excerpt": "Join us THIS Saturday April 20th for the Cary Masjid Eid Festival! 29 Feet tall Water slides, popcorn, snow cones, cotton Candy, gyros, pony rides, petting zoo, clothing and food vendors! Get your tickets here: https://tinyurl.com/icceidfest",
    "image": "/media/events/6007.webp",
    "url": "https://www.carymasjid.org/event/cary-masjid-eid-mela/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5988",
    "title": "Salat al-Kusuf",
    "when": "April 8, 2024 @ 1:58 pm - 4:30 pm",
    "start": "2024-04-08",
    "end": null,
    "time": "1:58 pm – 4:30 pm",
    "excerpt": "Join us on Monday, April 8th at 1:58pm for Salat al-Kusuf, a sunnah prayer during the solar eclipse. Narrated Abu Bakr: The Prophet (ﷺ) said, \"The sun and the moon do not eclipse because of someone’s death. So whenever you see these eclipses pray and invoke (Allah) till the eclipse…",
    "image": "/media/events/5988.webp",
    "url": "https://www.carymasjid.org/event/salat-al-kusuf/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5938",
    "title": "Sister’s Quran and Chai",
    "when": "March 31, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-03-31",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on March 31sr after Dhuhr prayer for the next session of our Quran and Chai series! Sr. Madiha is back and she will be discussing Surah Al-Qadr. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To sign…",
    "image": "/media/events/5938.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-10/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5841",
    "title": "Sister’s Quran and Chai",
    "when": "March 24, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-03-24",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on March 24th after Dhuhr prayer for the next session of our Quran and Chai series! Sr. Madiha is back and she will be discussing Surah Al-Baqarah 183-187. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To…",
    "image": "/media/events/5841.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-9/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5799",
    "title": "ICC Sisters Tasbih Making",
    "when": "March 10, 2024 @ 2:00 pm - 3:00 pm",
    "start": "2024-03-10",
    "end": null,
    "time": "2:00 pm – 3:00 pm",
    "excerpt": "Join the ICC Sisters on March 10th at 2pm at ICC for a fun afternoon of tasbih making and a short halaqa on Ramadan preparation by Sr. Madiha! Open to sisters of all ages! Register here!",
    "image": "/media/events/5799.webp",
    "url": "https://www.carymasjid.org/event/icc-sisters-tasbih-making/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5804",
    "title": "Welcoming Ramadan w/Our Sheikhs",
    "when": "March 10, 2024 @ 12:00 pm - 1:30 pm",
    "start": "2024-03-10",
    "end": null,
    "time": "12:00 pm – 1:30 pm",
    "excerpt": "Come to learn about the spirituality of Ramadan and fasting, the contribution of Ramadan towards self discipline and self improvement, and the contribution of fasting to social justice and solidarity. Our speakers will be Sh. Khalid Shwaiki, Sh, Sami Kocak, and Sh. Omar Mohsin. There will also be a beautiful…",
    "image": "/media/events/5804.webp",
    "url": "https://www.carymasjid.org/event/welcoming-ramadan-w-our-sheikhs/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5620",
    "title": "Youth Taraweeh",
    "when": "March 10, 2024 - April 9, 2024",
    "start": "2024-03-10",
    "end": "2024-04-09",
    "time": null,
    "excerpt": "ICC is pleased to announce that we will be having Youth-Led Taraweeh this year during Ramadan inshAllah. Youth Taraweeh will be held in the Banquet Hall. Parents and Huffaz, please register for a wonderful opportunity to practice leading Taraweeh and improve Hifdh memorization. Register here: http://tinyurl.com/iccyt2024 Please contact Br. Irfan…",
    "image": "/media/events/5620.webp",
    "url": "https://www.carymasjid.org/event/youth-taraweeh/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5518",
    "title": "Cary Masjid Annual Fundraiser – 2024",
    "when": "March 9, 2024 @ 5:30 pm - 8:00 pm",
    "start": "2024-03-09",
    "end": null,
    "time": "5:30 pm – 8:00 pm",
    "excerpt": "Buy tickets online: 2024 Fundraising Dinner – Adults ($35); Children ($10)",
    "image": "/media/events/5518.webp",
    "url": "https://www.carymasjid.org/event/cary-masjid-annual-fundraiser-2024/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5615",
    "title": "Sister’s Quran and Chai",
    "when": "March 3, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-03-03",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on March 3rd after Dhuhr prayer for the next session of our Quran and Chai series! We will be finishing our discussion on Prophet Ibrahim, led by Sr. Mariyam. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246.…",
    "image": "/media/events/5615.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-8/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5605",
    "title": "ICC Brothers: The Muslim Mind",
    "when": "February 25, 2024 @ 3:30 pm - 4:30 pm",
    "start": "2024-02-25",
    "end": null,
    "time": "3:30 pm – 4:30 pm",
    "excerpt": "Join us for the first-ever ICC Brothers event between 3:30 and Asr on February 25th. We will be providing information on how to prepare yourselves for the month of Ramadan led by our very own Br. Arbaz. This event is open to brothers of all ages and use this link…",
    "image": "/media/events/5605.webp",
    "url": "https://www.carymasjid.org/event/icc-brothers-the-muslim-mind/",
    "categories": [
      "masjid",
      "brothers",
      "youth"
    ]
  },
  {
    "id": "5587",
    "title": "15th Sha`ban – Shab-e-Baraat",
    "when": "February 24, 2024 @ 7:45 pm - 11:00 pm",
    "start": "2024-02-24",
    "end": null,
    "time": "7:45 pm – 11:00 pm",
    "excerpt": "Join us at ICC with your FAMILY on FEBRUARY 24th after ISHA prayer for the amazing opportunity to learn about the importance of Night of 15th Sha’ban Led by Imam Sami Kocak. A spiritual evening and all night of Nawafil & SALAH lead by imam! PROGRAM: 07:45 PM: Starting with…",
    "image": "/media/events/5587.webp",
    "url": "https://www.carymasjid.org/event/15th-shaiban-shab-e-baraat/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5562",
    "title": "Sister’s Quran and Chai",
    "when": "February 18, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-02-18",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on February 18th after Dhuhr prayer for the next session of our Quran and Chai series! We will be discussing Prophet Ibrahim, led by Sr. Mariyam. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To sign up,…",
    "image": "/media/events/5562.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-6/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5573",
    "title": "ICC Youth Saturday Night @ ICC: Self Improvement Series",
    "when": "February 17, 2024 @ 6:00 pm - 8:00 pm",
    "start": "2024-02-17",
    "end": null,
    "time": "6:00 pm – 8:00 pm",
    "excerpt": "Join ICC Youth for a halaqa on What is Self! This is a series of sessions to discuss, enlighten, and uplift our lives through our faith. This program is open to high school and college students. Program runs from maghrib to isha. Register online here!",
    "image": "/media/events/5573.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-saturday-night-icc-self-improvement-series-2/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5558",
    "title": "ICC Sisters Cookie Decorating",
    "when": "February 11, 2024 @ 3:00 pm - 4:00 pm",
    "start": "2024-02-11",
    "end": null,
    "time": "3:00 pm – 4:00 pm",
    "excerpt": "Join the ICC Sisters on February 11th at 3pm at ICC for a fun afternoon of cookie decorating! Open to sisters of all ages! Registration and payment of $5 required! Register here!",
    "image": "/media/events/5558.webp",
    "url": "https://www.carymasjid.org/event/icc-sisters-cookie-decorating/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5552",
    "title": "ICC Brothers Sports Day",
    "when": "February 10, 2024 @ 7:00 pm - 9:00 pm",
    "start": "2024-02-10",
    "end": null,
    "time": "7:00 pm – 9:00 pm",
    "excerpt": "ICC Youth and AMYC are happy to welcome you to register for our upcoming Youth Brothers Sports Day! Please take a second to review the information below and fill out the form. Regulations: -Games will be held tournament style -7 mins games -Teams will consist of 7 members, no exceptions…",
    "image": "/media/events/5552.webp",
    "url": "https://www.carymasjid.org/event/icc-brothers-sports-day/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5565",
    "title": "Sister’s Quran and Chai",
    "when": "February 4, 2024 @ 3:00 pm - 4:00 pm",
    "start": "2024-02-04",
    "end": null,
    "time": "3:00 pm – 4:00 pm",
    "excerpt": "Join the ICC Sisters on Feb 4th at 3pm for the next session of our Quran and Chai series! We will be starting Surah Inshirah, led by Sr. Madiha. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To sign up, click…",
    "image": "/media/events/5565.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-7/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5498",
    "title": "Sister’s Quran and Chai",
    "when": "January 21, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-01-21",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on Jan 21st after Dhuhr prayer for the next session of our Quran and Chai series! We will be finishing Surah Ad-Duha, led by Sr. Madiha. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To sign up,…",
    "image": "/media/events/5498.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-5/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5479",
    "title": "ICC Youth Winter Bonfire",
    "when": "January 13, 2024 @ 6:00 pm - 9:00 pm",
    "start": "2024-01-13",
    "end": null,
    "time": "6:00 pm – 9:00 pm",
    "excerpt": "Join us on Saturday, Jan 13th @ 6pm for a fun community bonfire at ICC with delicious s’mores, a halaqa by Br. Rakan DiarBakerli, and yummy food and drinks for purchase by Biscuit Haven and Chai Street & Co! Open to high school and up! Entry Fee is $5/person via…",
    "image": "/media/events/5479.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-winter-bonfire-2/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5482",
    "title": "Sister’s Quran and Chai",
    "when": "January 7, 2024 @ 2:00 pm - 3:30 pm",
    "start": "2024-01-07",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on Jan 7th after Dhuhr prayer for the next session of our Quran and Chai series! We will be finishing Surah Ar-Rahman, led by Sr. Madiha. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To sign up,…",
    "image": "/media/events/5482.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-4/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5473",
    "title": "ICC Youth Ice Skating @ Fenton",
    "when": "December 30, 2023 @ 5:00 pm - 8:00 pm",
    "start": "2023-12-30",
    "end": null,
    "time": "5:00 pm – 8:00 pm",
    "excerpt": "Join ICC Youth at Fenton Square on December 30th at 5 PM for some hot chocolate and Ice Skating. Everyone is welcome to join!!! This is a family event for all ages! Please fill out the RSVP so we can get an accurate headcount and if you want to skate,…",
    "image": "/media/events/5473.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-ice-skating-fenton/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5467",
    "title": "ICC Weekend Seminar w/Dr. Murat Ozturk",
    "when": "December 16, 2023 - December 17, 2023",
    "start": "2023-12-16",
    "end": "2023-12-17",
    "time": null,
    "excerpt": "Join us on December 16 and 17 for a weekend of seminars by Dr. Murat Ozturk! Dec 16 5:30p-7:00p: Session for High School & College Students – Being Young, Muslim and American: Understanding and surviving through the identity struggles of Muslim American youth Dec 16 7:45p-9:30p: Session for Mentors –…",
    "image": "/media/events/5467.webp",
    "url": "https://www.carymasjid.org/event/icc-weekend-seminar-w-dr-murat-ozturk/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5453",
    "title": "Sister’s Quran and Chai",
    "when": "December 10, 2023 @ 2:00 pm - 3:30 pm",
    "start": "2023-12-10",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on Dec 10th after Dhuhr prayer for the next session of our Quran and Chai series! We will be covering Surah Ar-Rahman, led by Sr. Madiha. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To sign up,…",
    "image": "/media/events/5453.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-3/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5449",
    "title": "Annual Milad Un Nabi (PBUH)",
    "when": "November 18, 2023 @ 8:00 pm - 10:00 pm",
    "start": "2023-11-18",
    "end": null,
    "time": "8:00 pm – 10:00 pm",
    "excerpt": "Join us for Annual Milad-un-Nabi (PBUH) with special guest visiting from Pakistan. Hafiz Al-Haaj Muhammad Ali Soharwardi, a world renowned Naat Khuwan. Featured on many TV channels.",
    "image": "/media/events/5449.webp",
    "url": "https://www.carymasjid.org/event/annual-milad-un-nabi-pbuh/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5441",
    "title": "ICC Youth Fall Feast",
    "when": "November 18, 2023 @ 6:00 pm - 8:30 pm",
    "start": "2023-11-18",
    "end": null,
    "time": "6:00 pm – 8:30 pm",
    "excerpt": "Join us for a charcuterie-themed potluck event and halaqah on gratitude with special guest, Ali Hida! This is a potluck event and you must register to attend. Additionally, if you are bringing a dish, please complete the sign up genius! Links to sign up here!",
    "image": "/media/events/5441.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-fall-feast/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5429",
    "title": "Sister’s Quran and Chai",
    "when": "November 12, 2023 @ 2:00 pm - 3:30 pm",
    "start": "2023-11-12",
    "end": null,
    "time": "2:00 pm – 3:30 pm",
    "excerpt": "Join the ICC Sisters on Nov 12th after Dhuhr prayer for the next session of our Quran and Chai series! We will be covering Surah Al-Mulk, led by Sr. Madiha. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To sign up,…",
    "image": "/media/events/5429.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5438",
    "title": "ICC Youth Saturday Night @ ICC: Self Improvement Series",
    "when": "November 11, 2023 @ 4:00 pm - 8:00 pm",
    "start": "2023-11-11",
    "end": null,
    "time": "4:00 pm – 8:00 pm",
    "excerpt": "Join ICC Youth for the second session of a new self improvement series! This is a series of sessions to discuss, enlighten, and uplift our lives through our faith. This program is open to high school and college students. Program includes jeopardy and a lecture and runs from Asr to…",
    "image": "/media/events/5438.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-saturday-night-icc-self-improvement-series/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5433",
    "title": "Sister’s Quran and Chai",
    "when": "October 29, 2023 @ 11:00 am - 12:00 pm",
    "start": "2023-10-29",
    "end": null,
    "time": "11:00 am – 12:00 pm",
    "excerpt": "Join the ICC Sisters on Oct 29th at 11am for the first session of our Quran and Chai series! We will be covering Surah Al-Mulk, led by Sr. Madiha. This series is open to sisters of all ages! For questions, please contact Sr. Amira @ 919-274-5246. To sign up, click…",
    "image": "/media/events/5433.webp",
    "url": "https://www.carymasjid.org/event/sisters-quran-and-chai-2/",
    "categories": [
      "masjid",
      "sisters",
      "youth"
    ]
  },
  {
    "id": "5422",
    "title": "ICC Youth Saturday Night @ ICC: Self Improvement Series",
    "when": "October 28, 2023 @ 5:00 pm - 8:30 pm",
    "start": "2023-10-28",
    "end": null,
    "time": "5:00 pm – 8:30 pm",
    "excerpt": "Join ICC Youth for the first session of a new self improvement series! This is a series of sessions to discuss, enlighten, and uplift our lives through our faith. This program is open to high school and college students. Program includes games, football, pizza, and lecture and runs from Asr…",
    "image": "/media/events/5422.webp",
    "url": "https://www.carymasjid.org/event/saturday-night-icc-self-improvement-series/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5400",
    "title": "ICC Youth State Fair Night",
    "when": "October 21, 2023 @ 5:00 pm - 9:00 pm",
    "start": "2023-10-21",
    "end": null,
    "time": "5:00 pm – 9:00 pm",
    "excerpt": "Assalamualikum everyone! ICC Youth is back with their annual event at the NC State Fair on October 21st! Join us for food, rides, fun, and games! This is an evening event, from 5pm to 10pm, open to anyone over the age of 14. You must register to attend! Click here…",
    "image": "/media/events/5400.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-state-fair-night/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5409",
    "title": "Hearts In Pain: On Palestine",
    "when": "October 20, 2023 @ 8:15 pm - 9:30 pm",
    "start": "2023-10-20",
    "end": null,
    "time": "8:15 pm – 9:30 pm",
    "excerpt": "Please join ICC on Friday, October 20th after Isha prayer in a dua and discussion on Palestine, in light of history and sunnah. Speakers include Br. Shakil Ahmed, Imam Sami Kocak, and Imam Khaled Shwaiki.",
    "image": "/media/events/5409.webp",
    "url": "https://www.carymasjid.org/event/hearts-in-pain-on-palestine/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5387",
    "title": "Indus Hospital Fundraiser",
    "when": "October 14, 2023 @ 6:00 pm - 10:00 pm",
    "start": "2023-10-14",
    "end": null,
    "time": "6:00 pm – 10:00 pm",
    "excerpt": "Hosted By: Bushra Ansari (Pakistani Celebrity) IMPORTANT: ABSOLUTELY NO TICKETS WILL BE SOLD AT THE DOOR, PLEASE GET THEM IN ADVANCE.",
    "image": "/media/events/5387.webp",
    "url": "https://www.carymasjid.org/event/indus-hospital-fundraiser/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5392",
    "title": "College Admissions Seminar",
    "when": "October 4, 2023 @ 7:30 pm - 10:00 pm",
    "start": "2023-10-04",
    "end": null,
    "time": "7:30 pm – 10:00 pm",
    "excerpt": "OPEN TO ALL PARENTS AND HIGH SCHOOL STUDENTS! Join us on October 4th for a seminar on how to thrive during the college admissions process! The program provides a roadmap for what to do for success in each grade, as well as a clear path for scholarships and and college…",
    "image": "/media/events/5392.webp",
    "url": "https://www.carymasjid.org/event/college-admissions-seminar/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5343",
    "title": "September 27th: Revert Program",
    "when": "September 27, 2023 @ 6:30 pm - 8:30 pm",
    "start": "2023-09-27",
    "end": null,
    "time": "6:30 pm – 8:30 pm",
    "excerpt": "The Islamic Center of Cary will be hosting our ninth meeting of our revert program on September 27th at 6:30pm at Cary Masjid. Join us for a potluck and halaqa on Salah and Zakat by Sheikh Atiq Taiyab! Feel free to bring a dish! For more information, please contact: Imam…",
    "image": "/media/events/5343.webp",
    "url": "https://www.carymasjid.org/event/september-27th-revert-program/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5348",
    "title": "ICC x AMYC x ICM Youth Carowinds Trip",
    "when": "September 23, 2023 @ 7:00 am - 7:30 pm",
    "start": "2023-09-23",
    "end": null,
    "time": "7:00 am – 7:30 pm",
    "excerpt": "We’re excited to announce another collaboration of the Cary x Apex x Morrisville Youth Committees! Join us on a youth trip to Carowinds on September 23rd from 7am to 7:30pm! This trip is only for ages 14 and up (no exceptions) and is by registration only. Click here to register. …",
    "image": "/media/events/5348.webp",
    "url": "https://www.carymasjid.org/event/maccarowinds/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5279",
    "title": "August 30th: Revert Program",
    "when": "August 30, 2023 @ 6:30 pm - 8:30 pm",
    "start": "2023-08-30",
    "end": null,
    "time": "6:30 pm – 8:30 pm",
    "excerpt": "The Islamic Center of Cary will be hosting our eighth meeting of our revert program on August 30th at 6:30pm at Cary Masjid. Join us for a potluck and halaqa on Shahada and Salah by Sheikh Atiq Taiyab! Feel free to bring a dish! For more information, please contact: Imam…",
    "image": "/media/events/5279.webp",
    "url": "https://www.carymasjid.org/event/august-30th-revert-program/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5286",
    "title": "ICC Youth Sister’s Pottery Painting",
    "when": "August 27, 2023 @ 11:00 am - 1:00 pm",
    "start": "2023-08-27",
    "end": null,
    "time": "11:00 am – 1:00 pm",
    "excerpt": "Join the ICC Youth sisters on Sunday, August 27th from 11am-1pm at Color Me Mine in Cary for a fun day of pottery painting! This event is open to ladies 14-26! Color Me Mine: 316 Colonades Way, Cary, NC 27518 Cost: $10 studio fee & the cost of your piece(s).…",
    "image": "/media/events/5286.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-sisters-pottery-painting/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5273",
    "title": "Jashn e Milad un Nabi",
    "when": "August 19, 2023 @ 6:30 pm - 10:00 pm",
    "start": "2023-08-19",
    "end": null,
    "time": "6:30 pm – 10:00 pm",
    "excerpt": "",
    "image": "/media/events/5273.webp",
    "url": "https://www.carymasjid.org/event/jashn-e-milad-un-nabi/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5223",
    "title": "Weekend of Inspiration with Sheikh Umair Haseeb",
    "when": "July 29, 2023 @ 9:00 am - 12:30 pm",
    "start": "2023-07-29",
    "end": null,
    "time": "9:00 am – 12:30 pm",
    "excerpt": "Join ICC Youth & ICC on Saturday, July 29th @ 10am as we explore Chapter 4 of The Book of Assistance with Sheikh Umair Haseeb! We will also have a special pop up by local Muslim businesses: Chai Street & Co, Crumble Cups, & Biscuit Haven starting 9am! Social hour…",
    "image": "/media/events/5223.webp",
    "url": "https://www.carymasjid.org/event/weekend-of-inspiration-with-sheikh-umair-haseeb/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5227",
    "title": "Moharram – Family of Muhammad(PBUH) In Light of Qura’n and Sunnah",
    "when": "July 28, 2023 @ 6:30 pm - 10:00 pm",
    "start": "2023-07-28",
    "end": null,
    "time": "6:30 pm – 10:00 pm",
    "excerpt": "Cary Masjid presents a Moharram Program: Shaykh Sami: Importance of HIJRA in Moharram. Shaykh Manzar-ul-Islam: Family of prophet Muhammad (PBUH) in light Quran and Sunnah",
    "image": "/media/events/5227.webp",
    "url": "https://www.carymasjid.org/event/moharram-family-of-muhammadpbuh-in-light-of-quran-and-sunnah/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5218",
    "title": "ICC Youth Sisters’ Painting at the Park",
    "when": "July 23, 2023 @ 6:00 pm - 8:30 pm",
    "start": "2023-07-23",
    "end": null,
    "time": "6:00 pm – 8:30 pm",
    "excerpt": "Calling all sisters! Please join us at the Cary Bond Park on Sunday, July 23rd at 6pm for a late afternoon of painting and fun with the girls! The cost to attend is $5, and pre-registration is required! Spots are very limited! RSVP here!",
    "image": "/media/events/5218.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-sisters-painting-at-the-park/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5277",
    "title": "ICC Youth Sisters’ Pottery Painting",
    "when": "July 23, 2023 @ 6:00 pm - 8:30 pm",
    "start": "2023-07-23",
    "end": null,
    "time": "6:00 pm – 8:30 pm",
    "excerpt": "Calling all sisters! Please join us at the Cary Bond Park on Sunday, July 23rd at 6pm for a late afternoon of painting and fun with the girls! The cost to attend is $5, and pre-registration is required! Spots are very limited! RSVP here!",
    "image": "/media/events/5277.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-sisters-pottery-painting-2/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5241",
    "title": "Pictures from Hajj Felicitation Event",
    "when": "July 21, 2023 @ 6:30 pm - 10:00 pm",
    "start": "2023-07-21",
    "end": null,
    "time": "6:30 pm – 10:00 pm",
    "excerpt": "https://photos.app.goo.gl/wnNwZCCkZz8csHi37 IG: @suhaahmedphoto",
    "image": "/media/events/5241.webp",
    "url": "https://www.carymasjid.org/event/pictures-from-hajj-felicitation/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5213",
    "title": "July 16th: Revert Program",
    "when": "July 16, 2023 @ 6:30 pm - 8:30 pm",
    "start": "2023-07-16",
    "end": null,
    "time": "6:30 pm – 8:30 pm",
    "excerpt": "The Islamic Center of Cary will be hosting our seventh meeting of our revert program on July 16th at 6:30pm at Cary Masjid. Join us for a potluck and halaqa by Imam Sami on our new Pillars of islam series! Feel free to bring a dish! For more information, please…",
    "image": "/media/events/5213.webp",
    "url": "https://www.carymasjid.org/event/july-16th-revert-program/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5209",
    "title": "ICC Youth Bowling Night",
    "when": "July 15, 2023 @ 7:00 pm - 9:00 pm",
    "start": "2023-07-15",
    "end": null,
    "time": "7:00 pm – 9:00 pm",
    "excerpt": "Grab your friends and join us at Buffaloe Lanes Cary this Saturday, July 15th at 7pm for a night of bowling fun! All ages welcome! $9 per person (includes game and shoe rental) RSVP here!",
    "image": "/media/events/5209.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-bowling-night-2/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5196",
    "title": "EID-UL-ADHA – 2023",
    "when": "June 28, 2023 @ 7:00 am - 10:30 am",
    "start": "2023-06-28",
    "end": null,
    "time": "7:00 am – 10:30 am",
    "excerpt": "",
    "image": "/media/events/5196.webp",
    "url": "https://www.carymasjid.org/event/eid-ul-adha-2023/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5189",
    "title": "ICC Youth Roller Skating Night",
    "when": "June 24, 2023 @ 4:00 pm - 6:30 pm",
    "start": "2023-06-24",
    "end": null,
    "time": "4:00 pm – 6:30 pm",
    "excerpt": "Grab your friends and your skates and join us at United Skates of America this Saturday, June 24th from 4-6:30pm for a night of roller skating fun! All ages welcome! 27604 $14 per person (includes admission and skate rental) – you’re welcome to bring your own skates! RSVP here!",
    "image": "/media/events/5189.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-roller-skating/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5185",
    "title": "June 21st: Revert Program",
    "when": "June 21, 2023 @ 6:30 pm - 8:30 pm",
    "start": "2023-06-21",
    "end": null,
    "time": "6:30 pm – 8:30 pm",
    "excerpt": "The Islamic Center of Cary will be hosting our sixth meeting of our revert program on June 21st at 6:30pm in the NEW Cary Masjid. Join us for a potluck and halaqa by Imam Sami on how to choose your spouse! Feel free to bring a dish! For more information,…",
    "image": "/media/events/5185.webp",
    "url": "https://www.carymasjid.org/event/june-21st-revert-program/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5045",
    "title": "Python Programming (for grades 8th to 10th. Bring your own laptop)",
    "when": "June 18, 2023 @ 12:00 pm - August 13, 2023 @ 1:30 pm",
    "start": "2023-06-18",
    "end": "2023-08-13",
    "time": "12:00 pm – 1:30 pm",
    "excerpt": "Register here: https://mohid.co/go/OQEnynK",
    "image": "/media/events/5045.webp",
    "url": "https://www.carymasjid.org/event/python-programming-for-grades-8th-to-10th-bring-your-own-laptop/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5173",
    "title": "ICC Youth Sisters Boba Night",
    "when": "June 11, 2023 @ 5:00 pm - 8:00 pm",
    "start": "2023-06-11",
    "end": null,
    "time": "5:00 pm – 8:00 pm",
    "excerpt": "Join the sisters on June 11th from 5-8pm at BrecoTea in Cary for a casual meet and greet event and halaqa! Open to sisters only, high school and up! Hope to see you there inshAllah!",
    "image": "/media/events/5173.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-sisters-boba-night/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5096",
    "title": "ICC Youth Mafia Night – May 28th",
    "when": "May 28, 2023 @ 6:00 pm - 8:30 pm",
    "start": "2023-05-28",
    "end": null,
    "time": "6:00 pm – 8:30 pm",
    "excerpt": "Join us this upcoming weekend for a fun night of mafia, burgers, and a halaqa by Arbaz at our biweekly program! Open to high schoolers and up. Registration is required to attend! RSVP here!",
    "image": "/media/events/5096.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-mafia-night-may-28th/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5067",
    "title": "The POWER of Collective Du’a",
    "when": "May 18, 2023 @ 8:30 pm - 9:00 pm",
    "start": "2023-05-18",
    "end": null,
    "time": "8:30 pm – 9:00 pm",
    "excerpt": "",
    "image": "/media/events/5067.webp",
    "url": "https://www.carymasjid.org/event/the-power-of-collective-dua/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5092",
    "title": "May 17th: Fifth Revert Program",
    "when": "May 17, 2023 @ 6:30 pm - 8:30 pm",
    "start": "2023-05-17",
    "end": null,
    "time": "6:30 pm – 8:30 pm",
    "excerpt": "The Islamic Center of Cary will be hosting our fifth meeting of our revert program on May 17th at 6:30pm in the NEW Cary Masjid. Join us for our first ever board potluck and halaqa by Imam Sami! For more information, please contact: Imam Sami Kocak @ (248) 619-6988 or…",
    "image": "/media/events/5092.webp",
    "url": "https://www.carymasjid.org/event/may-17th-fifth-revert-program/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5088",
    "title": "ICC Youth Saturday Night Program – May 13th",
    "when": "May 13, 2023 @ 6:00 pm - 8:30 pm",
    "start": "2023-05-13",
    "end": null,
    "time": "6:00 pm – 8:30 pm",
    "excerpt": "Join us this upcoming weekend for our biweekly Saturday night program, featuring a halaqa and activities! Open to high schoolers and up. Registration is required to attend!",
    "image": "/media/events/5088.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-saturday-night-program-may-13th/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5031",
    "title": "EID MELA",
    "when": "April 29, 2023 @ 12:00 pm - 6:00 pm",
    "start": "2023-04-29",
    "end": null,
    "time": "12:00 pm – 6:00 pm",
    "excerpt": "",
    "image": "/media/events/5031.webp",
    "url": "https://www.carymasjid.org/event/icc-eid-mela-icc/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5084",
    "title": "Frankie’s Mega Eid Collaboration Event",
    "when": "April 23, 2023 @ 7:00 pm - 9:00 pm",
    "start": "2023-04-23",
    "end": null,
    "time": "7:00 pm – 9:00 pm",
    "excerpt": "Are you ready for the greatest youth collaboration in the Triangle? Join 13 organizations and come together in the Mega Eid Event! Join us Sunday April 23rd at 7pm at Frankie’s Raleigh. Attendees are responsible for the purchase of tickets, food, and drinks from Frankies. See you all there!",
    "image": "/media/events/5084.webp",
    "url": "https://www.carymasjid.org/event/frankies-mega-eid-collaboration-event/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5075",
    "title": "April 19th: Fourth Revert Program",
    "when": "April 19, 2023 @ 6:00 pm - 9:00 pm",
    "start": "2023-04-19",
    "end": null,
    "time": "6:00 pm – 9:00 pm",
    "excerpt": "The Islamic Center of Cary will be hosting our fourth meeting of our revert program on April 19th at 6pm in the NEW Cary Masjid. Join us for a halaqa by Imam Salahuddin and our very first iftar! For more information, please contact: Imam Sami Kocak @ (248) 619-6988 or…",
    "image": "/media/events/5075.webp",
    "url": "https://www.carymasjid.org/event/april-19th-fourth-revert-program/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5079",
    "title": "ICC Youth Ramadan Itikaaf 2.0",
    "when": "April 15, 2023 @ 11:00 pm - April 16, 2023 @ 7:00 am",
    "start": "2023-04-15",
    "end": "2023-04-16",
    "time": "11:00 pm – 7:00 am",
    "excerpt": "Join us for a night of ibadah at the new Cary Masjid on the night of April 15th into the morning of April 16th. Ages 18+. We will have snacks, a halaqah, Quran and Discussion circles, Qiyaam, and suhoor! Please bring your own blankets/sleeping materials! We hope to see you…",
    "image": "/media/events/5079.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-ramadan-itikaaf-2-0/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5071",
    "title": "ICC x AMYC x ICM Youth Iftar",
    "when": "April 7, 2023 @ 6:30 pm - 9:00 pm",
    "start": "2023-04-07",
    "end": null,
    "time": "6:30 pm – 9:00 pm",
    "excerpt": "We’re excited to announce the first collaboration of the Cary x Apex x Morrisville Youth Committees! Come by on April 7th at 6:30 to the ICM Banquet Hall for delicious iftar and dinner from Hibachi Blue, an engaging halaqa by Ali Hida, and much more! Ages 13 to 28.",
    "image": "/media/events/5071.webp",
    "url": "https://www.carymasjid.org/event/icc-x-amyc-x-icm-youth-iftar/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4901",
    "title": "ICC Youth Volunteering @ OCC",
    "when": "April 1, 2023 @ 8:00 am - 5:00 pm",
    "start": "2023-04-01",
    "end": null,
    "time": "8:00 am – 5:00 pm",
    "excerpt": "Join us on April 1st as we volunteer and distribute food bags for those in need at Oak City Cares!",
    "image": "/media/events/4901.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-volunteering-occ/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4894",
    "title": "ICC Youth x Fajr Circle Brothers Overnight",
    "when": "March 25, 2023 @ 11:00 pm - March 26, 2023 @ 7:00 am",
    "start": "2023-03-25",
    "end": "2023-03-26",
    "time": "11:00 pm – 7:00 am",
    "excerpt": "Join us for a fun night at the new Cary Masjid on the night of March 25th into the morning of March 26th. We will have Biscuit Haven for purchase after Taraweeh, a halaqah led by Jibran Abdeen, Sahaba Storytime with Arbaz, Wrestling, a build your own suhoor station, a…",
    "image": "/media/events/4894.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-x-fajr-circle-brothers-overnight/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4897",
    "title": "ICC Youth Benefit Iftar @ FF Chicken",
    "when": "March 25, 2023 @ 7:00 pm - 8:30 pm",
    "start": "2023-03-25",
    "end": null,
    "time": "7:00 pm – 8:30 pm",
    "excerpt": "Join us on Saturday, March 25th for a benefit night at FF Chicken at 7pm! We will be taking pre-orders for food and share iftar and Maghrib prayer together!",
    "image": "/media/events/4897.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-benefit-iftar-ff-chicken/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4891",
    "title": "ICC Youth x Fajr Circle Sisters Overnight",
    "when": "March 24, 2023 @ 11:00 pm - March 25, 2023 @ 7:00 am",
    "start": "2023-03-24",
    "end": "2023-03-25",
    "time": "11:00 pm – 7:00 am",
    "excerpt": "Join us for a fun night at the new Cary Masjid on the night of March 24th into the morning of March 25th. We will have Biscuit Haven for purchase after Taraweeh, a halaqah led by Sinthia Shabnam, Bullet Journaling (materials will be provided), lanterns, build your own suhoor station,…",
    "image": "/media/events/4891.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-x-fajr-circle-sisters-overnight/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4839",
    "title": "NEW CARY MASJID granted certificate of occupancy",
    "when": "March 17, 2023",
    "start": "2023-03-17",
    "end": null,
    "time": null,
    "excerpt": "Assalamu Alaikum It is a great blessing of AllahSWT that I am pleased to inform you: today, we were granted the Certificate of Occupancy for the “New Cary Masjid.” It is a result of all your dua and effort that AllahSWT has blessed our community with this amazing building. I…",
    "image": "/media/events/4839.webp",
    "url": "https://www.carymasjid.org/event/4839/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "4815",
    "title": "March 15th: Third Revert Program",
    "when": "March 15, 2023 @ 7:30 pm - 9:30 pm",
    "start": "2023-03-15",
    "end": null,
    "time": "7:30 pm – 9:30 pm",
    "excerpt": "The Islamic Center of Cary will be hosting our third meeting of our revert program on March 15th at Maghrib in the NEW Cary Masjid. Join us for a special Q&A session w/Br. Igibek and Imam Sami regarding preparing for Ramadan! There will be a social hour and dinner to…",
    "image": "/media/events/4815.webp",
    "url": "https://www.carymasjid.org/event/march-15th-third-revert-program/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "4803",
    "title": "ICC Youth Saturday Night Program – March 11th",
    "when": "March 11, 2023 @ 5:30 pm - 8:00 pm",
    "start": "2023-03-11",
    "end": null,
    "time": "5:30 pm – 8:00 pm",
    "excerpt": "Join ICC Youth for our last biweekly Saturday night program before Ramadan! We will have a halaqa, food, games, and activities! Program will run Maghrib to Isha at the old Cary Masjid this Saturday, March 11th. Please sign up here!",
    "image": "/media/events/4803.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-saturday-night-program-march-11th/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4793",
    "title": "NISF SHA’BAN",
    "when": "March 6, 2023 @ 8:00 pm - March 7, 2023 @ 6:00 am",
    "start": "2023-03-06",
    "end": "2023-03-07",
    "time": "8:00 pm – 6:00 am",
    "excerpt": "",
    "image": "/media/events/4793.webp",
    "url": "https://www.carymasjid.org/event/nisf-shaban/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "4785",
    "title": "ICC Youth NCSU College Tour",
    "when": "March 4, 2023 @ 2:30 pm - 6:00 pm",
    "start": "2023-03-04",
    "end": null,
    "time": "2:30 pm – 6:00 pm",
    "excerpt": "Calling all high school juniors and seniors and college transfer students! Join ICC Youth for a tour of NC State University on March 4th at 2:30pm! We will take a tour around campus, meet up with NCSU MSA, have a major/degree workshop, and check out MIST Carolina! Registration is required.…",
    "image": "/media/events/4785.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-ncsu-college-tour/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4782",
    "title": "ICC Youth Saturday Night Program – Feb 25th",
    "when": "February 25, 2023 @ 5:30 pm - 8:00 pm",
    "start": "2023-02-25",
    "end": null,
    "time": "5:30 pm – 8:00 pm",
    "excerpt": "Join ICC Youth for our biweekly Saturday night program! We will have a halaqa, food, games, and activities! Program will run Maghrib to Isha at the old Cary Masjid this Saturday, Jan 25th. Please sign up here!",
    "image": "/media/events/4782.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-saturday-night-program-feb-25th/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4763",
    "title": "ICC Youth UNC College Tour",
    "when": "February 18, 2023 @ 12:00 pm - 5:30 pm",
    "start": "2023-02-18",
    "end": null,
    "time": "12:00 pm – 5:30 pm",
    "excerpt": "Calling all high school juniors and seniors! Join ICC Youth for a tour of UNC Chapel Hill on Feb 18th at noon! We will take a tour around campus, meet up with UNC MSA, have a major/degree workshop, and explore Franklin St. Registration is required. Register here.",
    "image": "/media/events/4763.webp",
    "url": "https://www.carymasjid.org/event/unctour/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4774",
    "title": "Food Sale &#038; Fundraiser for Turkey &#038; Syria",
    "when": "February 17, 2023 @ 6:00 pm - 8:00 pm",
    "start": "2023-02-17",
    "end": null,
    "time": "6:00 pm – 8:00 pm",
    "excerpt": "Turkish and Pakistani foods will be on sale this Friday from Maghrib to Isha at the Old Cary Masjid! All proceeds will go towards the benefit of victims of the earthquake in Turkey and Syria. Items include: Biryani, Haleem, Kabob rolls, Uzbek Pulao, Bar-B-Que, Baklava, and Drinks Please contact Sr.…",
    "image": "/media/events/4774.webp",
    "url": "https://www.carymasjid.org/event/food-sale-fundraiser-for-turkey-syria/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "4752",
    "title": "Quran Night with Sh. Dr. Ahmed Nuaina",
    "when": "February 12, 2023 @ 5:00 pm",
    "start": "2023-02-12",
    "end": null,
    "time": "5:00 pm",
    "excerpt": "",
    "image": "/media/events/4752.webp",
    "url": "https://www.carymasjid.org/event/quran-night-with-sh-dr-ahmed-nuaina/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "4764",
    "title": "ICC Youth Saturday Night Program – Feb 11th",
    "when": "February 11, 2023 @ 5:30 pm - 8:00 pm",
    "start": "2023-02-11",
    "end": null,
    "time": "5:30 pm – 8:00 pm",
    "excerpt": "Join ICC Youth for the start of our biweekly Saturday night program! We will have a halaqa, food, games, and activities! Program will run Maghrib to Isha at the old Cary Masjid this Saturday, Jan 11th. Please sign up here!",
    "image": "/media/events/4764.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-saturday-night-program-feb-11th/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4738",
    "title": "February 8th: Second Revert Program",
    "when": "February 8, 2023 @ 5:00 pm - 8:00 pm",
    "start": "2023-02-08",
    "end": null,
    "time": "5:00 pm – 8:00 pm",
    "excerpt": "The Islamic Center of Cary will be hosting our second meeting of our revert program on February 8th at Maghrib in the NEW Cary Masjid. Join us for a special Q&A session w/ Imam Oliver and Imam Sami regarding preparing for Ramadan and the importance of Rajab, Sha’ban, and Ramadan!…",
    "image": "/media/events/4738.webp",
    "url": "https://www.carymasjid.org/event/revert-program-2/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "4744",
    "title": "February 3rd: High School Dinner",
    "when": "February 3, 2023 @ 5:00 pm - 8:00 pm",
    "start": "2023-02-03",
    "end": null,
    "time": "5:00 pm – 8:00 pm",
    "excerpt": "Cary Masjid and local high school MSAs will be hosting a dinner for all high schoolers in the area! Join us before Maghrib on February 3rd for dinner, a halaqa, and more at the NEW Cary Masjid! Please RSVP using this link! For more information, please contact: Imam Sami Kocak…",
    "image": "/media/events/4744.webp",
    "url": "https://www.carymasjid.org/event/february-3rd-high-school-dinner/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "4717",
    "title": "Revert Program w/Imam Sami",
    "when": "January 11, 2023 @ 5:00 pm - 8:00 pm",
    "start": "2023-01-11",
    "end": null,
    "time": "5:00 pm – 8:00 pm",
    "excerpt": "The Islamic Center of Cary will be starting our revert program on January 11th at Maghrib. Join us for dinner, social hour, and a lecture on the Prophet’s (PBUH) first advices. For more information, please contact: Imam Sami Kocak @ (248) 619-6988 or Br. Hassan Siddiqui @ (561) 460-1058",
    "image": "/media/events/4717.webp",
    "url": "https://www.carymasjid.org/event/1-11-revert-program/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "4696",
    "title": "ICC Youth Ice Skating Event – JAN 7th",
    "when": "January 7, 2023 @ 5:00 pm - 7:30 pm",
    "start": "2023-01-07",
    "end": null,
    "time": "5:00 pm – 7:30 pm",
    "excerpt": "Come ice skate with us for your last chance this season and grab some hot cocoa with your friends! Everyone is welcome! This is a family friendly event for all ages. If you would like to skate, you can buy tickets online for $16, or buy them at Fenton (but…",
    "image": "/media/events/4696.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-ice-skating-event-jan-7th/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4675",
    "title": "ICC Youth x ICM Youth FIFA Finals Screening",
    "when": "December 18, 2022 @ 10:00 am - 1:00 pm",
    "start": "2022-12-18",
    "end": null,
    "time": "10:00 am – 1:00 pm",
    "excerpt": "Join us for a joint collaboration between the youth of ICC and ICM at the ICM Banquet Hall! We will be watching the FIFA finals with the community!",
    "image": "/media/events/4675.webp",
    "url": "https://www.carymasjid.org/event/fifa-finals-screening/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4651",
    "title": "ICC Youth Game Day",
    "when": "December 10, 2022 @ 1:00 pm - 4:00 pm",
    "start": "2022-12-10",
    "end": null,
    "time": "1:00 pm – 4:00 pm",
    "excerpt": "Please join ICC Youth on Saturday, Dec 10th from 1-4p for some fun games, snacks, and a brief halaqah! RSVP here!",
    "image": "/media/events/4651.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-game-day/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5107",
    "title": "ICC Youth Fall Board Banquet",
    "when": "November 23, 2022 @ 5:30 pm - 9:00 pm",
    "start": "2022-11-23",
    "end": null,
    "time": "5:30 pm – 9:00 pm",
    "excerpt": "Join us at the masjid Wednesday night for a charcuterie themed potluck event and halaqa on thankfulness with special guest, Shiraz Ahmed! RSVP linked below!",
    "image": "/media/events/5107.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-fall-board-banquet/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4594",
    "title": "Mehfil-e-Milaad-e-Mustafa (PBUH)",
    "when": "November 18, 2022 @ 6:00 pm - 8:30 pm",
    "start": "2022-11-18",
    "end": null,
    "time": "6:00 pm – 8:30 pm",
    "excerpt": "Please join with your family for the Barakah and blessings in the Mehfil-e-Milaad-Mustafa (PBUH) at Cary Majid.",
    "image": "/media/events/4594.webp",
    "url": "https://www.carymasjid.org/event/mehfil-e-milaad-e-mustafa-pbuh/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "4618",
    "title": "ICC Youth Food Drive",
    "when": "November 14, 2022 - November 24, 2022",
    "start": "2022-11-14",
    "end": "2022-11-24",
    "time": null,
    "excerpt": "Please join the ICC Youth in collecting non-perishable foods for the interfaith Food Shuttle.",
    "image": "/media/events/4618.webp",
    "url": "https://www.carymasjid.org/event/food-drive-iac-youth/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5110",
    "title": "ICC Youth Bowling Night",
    "when": "November 11, 2022 @ 8:00 pm - 10:00 pm",
    "start": "2022-11-11",
    "end": null,
    "time": "8:00 pm – 10:00 pm",
    "excerpt": "Join us for a fun night of bowling and arcade games! $12 to bowl 11.11.22 | 8PM BUFFALOE LANES CARY",
    "image": "/media/events/5110.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-bowling-night/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5113",
    "title": "ICC Youth Sahaba Series",
    "when": "October 15, 2022 @ 5:00 pm - 7:00 pm",
    "start": "2022-10-15",
    "end": null,
    "time": "5:00 pm – 7:00 pm",
    "excerpt": "",
    "image": "/media/events/5113.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-sahaba-series/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4396",
    "title": "ICC Youth Cricket",
    "when": "October 9, 2022 @ 10:30 am - 5:00 pm",
    "start": "2022-10-09",
    "end": null,
    "time": "10:30 am – 5:00 pm",
    "excerpt": "",
    "image": "/media/events/4396.webp",
    "url": "https://www.carymasjid.org/event/event-3/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4398",
    "title": "Mehfil-e-Midhat-un-Nabi (pbuh)",
    "when": "October 8, 2022 @ 5:30 pm - 9:00 pm",
    "start": "2022-10-08",
    "end": null,
    "time": "5:30 pm – 9:00 pm",
    "excerpt": "Mehfil-e-Midhat-un-Nabi(pbuh) Please come with your Family and be part of a blessed gathering for Zikar-Ullah and Nasheed for Rasool Allah (PBUH) SATURDAY, OCTOBER 8th, 2022. at Cary Masjid. InshaAllah. DINNER WILL BE SERVED. PLEASE RSVP HERE: https://tinyurl.com/midhatnabi",
    "image": "/media/events/4398.webp",
    "url": "https://www.carymasjid.org/event/event-4/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5120",
    "title": "ICC Youth Sahaba Series",
    "when": "September 24, 2022 @ 5:00 pm - 7:00 pm",
    "start": "2022-09-24",
    "end": null,
    "time": "5:00 pm – 7:00 pm",
    "excerpt": "",
    "image": "/media/events/5120.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-sahaba-series-2/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5127",
    "title": "ICC Youth x Cha House Night: Raleigh",
    "when": "September 13, 2022 @ 4:00 pm - 7:00 pm",
    "start": "2022-09-13",
    "end": null,
    "time": "4:00 pm – 7:00 pm",
    "excerpt": "",
    "image": "/media/events/5127.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-x-cha-house-night-raleigh/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "4314",
    "title": "SUNDAY School Starting September 11",
    "when": "September 11, 2022 @ 9:30 am - June 4, 2023 @ 10:00 pm",
    "start": "2022-09-11",
    "end": "2023-06-04",
    "time": "9:30 am – 10:00 pm",
    "excerpt": "InshaAllah, SUNDAY SCHOOL 2022-23 STARTING from SEPTEMBER 11th, 2022 &#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;– IQRA Academy On behalf of Cary Masjid, we welcome you to IQRA SUNDAY SCHOOL 2022-23 STARTING from Sep, 11th 2022 We appreciate your decision to join us in efforts to adorn the young generation with Islamic education. We pray that…",
    "image": "/media/events/4314.webp",
    "url": "https://www.carymasjid.org/event/sunday-school-starting-september-11-2/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "303",
    "title": "Public Speaking Course",
    "when": "September 4, 2022 @ 9:30 am - June 4, 2023 @ 10:00 pm",
    "start": "2022-09-04",
    "end": "2023-06-04",
    "time": "9:30 am – 10:00 pm",
    "excerpt": "First Public Speaking Course 4 Saturdays in September Brothers and Sister 11:00 AM to 1:30 PM FEE: $50 (For the whole program) Link to register: https://tinyurl.com/3ryjad5r PLEASE BRING the PRINT OUT of the Payment Receipt KEY SERVICES Construction Questions Construction Update Facebook Page",
    "image": "/media/events/303.webp",
    "url": "https://www.carymasjid.org/event/sunday-school-starting-september-11/",
    "categories": [
      "masjid"
    ]
  },
  {
    "id": "5130",
    "title": "ICC Youth x Cha House Night: Chapel Hill",
    "when": "September 2, 2022 @ 10:00 am - 7:00 pm",
    "start": "2022-09-02",
    "end": null,
    "time": "10:00 am – 7:00 pm",
    "excerpt": "",
    "image": "/media/events/5130.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-x-cha-house-night-chapel-hill/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5134",
    "title": "ICC Youth x Apex x Al Noor Cookout",
    "when": "August 7, 2022 @ 5:00 pm - 9:30 pm",
    "start": "2022-08-07",
    "end": null,
    "time": "5:00 pm – 9:30 pm",
    "excerpt": "",
    "image": "/media/events/5134.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-x-apex-x-al-noor-cookout/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5137",
    "title": "ICC Youth Taco Tuesday",
    "when": "July 12, 2022 @ 6:00 pm - 8:00 pm",
    "start": "2022-07-12",
    "end": null,
    "time": "6:00 pm – 8:00 pm",
    "excerpt": "",
    "image": "/media/events/5137.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-taco-tuesday/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5124",
    "title": "ICC Youth Sahaba Series",
    "when": "June 24, 2022 @ 5:00 pm - 7:00 pm",
    "start": "2022-06-24",
    "end": null,
    "time": "5:00 pm – 7:00 pm",
    "excerpt": "",
    "image": "/media/events/5124.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-sahaba-series-3/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5141",
    "title": "ICC Youth Sisters Picnic",
    "when": "June 17, 2022 @ 5:30 pm - 8:00 pm",
    "start": "2022-06-17",
    "end": null,
    "time": "5:30 pm – 8:00 pm",
    "excerpt": "",
    "image": "/media/events/5141.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-sisters-picnic/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5144",
    "title": "ICC Youth Sundae Social",
    "when": "June 3, 2022 @ 6:00 pm - 8:30 pm",
    "start": "2022-06-03",
    "end": null,
    "time": "6:00 pm – 8:30 pm",
    "excerpt": "",
    "image": "/media/events/5144.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-sundae-social/",
    "categories": [
      "masjid",
      "youth"
    ]
  },
  {
    "id": "5149",
    "title": "ICC Youth Kickoff",
    "when": "May 13, 2022 @ 6:00 pm - 9:00 pm",
    "start": "2022-05-13",
    "end": null,
    "time": "6:00 pm – 9:00 pm",
    "excerpt": "",
    "image": "/media/events/5149.webp",
    "url": "https://www.carymasjid.org/event/icc-youth-kickoff/",
    "categories": [
      "masjid",
      "youth"
    ]
  }
]
