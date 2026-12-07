// Contact, Volunteer and Mailing list, from carymasjid.org /contact-us/, /volunteer1/ and /mailing-list/.
// Names, phones and emails kept as published.

export const office = {
  name: "Islamic Center of Cary",
  street: "1155 W Chatham St",
  city: "Cary, NC 27511",
  mapEmbed: "https://www.google.com/maps?q=1155+W+Chatham+St,+Cary,+NC+27511&output=embed",
  directions: "https://www.google.com/maps/dir/?api=1&destination=1155+W+Chatham+St+Cary+NC+27511",
  photo: "/media/contact/mihrab.webp",
  photoAlt: "The mihrab of the Islamic Center of Cary, with blue tilework under a striped arch",
}

export type Person = { id: string; role: string; name: string; phone: string; tel: string; email: string; helps: string }

export const people: Person[] = [
  { id: "ameer", role: "Ameer", name: "Shakil Ahmed", phone: "(919) 244-7168", tel: "+19192447168", email: "ameer@carymasjid.org", helps: "Masjid leadership" },
  { id: "imam", role: "Imam and Religious Affairs", name: "Sami Kocak", phone: "248-619-6988", tel: "+12486196988", email: "samikocak@carymasjid.org", helps: "Religious questions and guidance" },
  { id: "finance", role: "Finance", name: "Shakil Ahmed", phone: "(919) 244-7168", tel: "+19192447168", email: "ahmed@carymasjid.org", helps: "Donations and finances" },
  { id: "operations", role: "Operations", name: "Nadeem Ahmed", phone: "919-579-6666", tel: "+19195796666", email: "nadeem@carymasjid.org", helps: "The building and day-to-day questions" },
]

/** Topics in the contact form. Each one shows who the message would go to. */
export const topics = [
  { id: "general", label: "General question", to: "operations" },
  { id: "religious", label: "Religious question", to: "imam" },
  { id: "donation", label: "Donations and receipts", to: "finance" },
  { id: "facility", label: "Building and facilities", to: "operations" },
  { id: "leadership", label: "Masjid leadership", to: "ameer" },
] as const

export const social = [
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/CaryMosque/" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/islamiccenterofcary" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@IslamicCenterofCary" },
  { id: "x", label: "X (Twitter)", href: "https://twitter.com/IslamicCenCary" },
]

export type VolunteerArea = { id: string; label: string; text: string; icon: string }

// The nine choices on the masjid's volunteer form, in the published order.
export const volunteerAreas: VolunteerArea[] = [
  { id: "fundraising", label: "Fundraising", text: "Help with campaigns and fundraising nights.", icon: "heart" },
  { id: "ramadan", label: "Ramadan/Taraweeh", text: "Iftars, Taraweeh nights and Eid.", icon: "moon" },
  { id: "youth", label: "Youth Committee", text: "Programs and events for young people.", icon: "users" },
  { id: "it", label: "IT, Audio/Video and Communication", text: "Sound, streaming, the website and announcements.", icon: "broadcast" },
  { id: "parking", label: "Parking Assistance during big events", text: "Guide cars and keep things moving on Eid and Jumuʼah.", icon: "car" },
  { id: "facility", label: "Facility Maintenance", text: "Keep the masjid clean, safe and in good repair.", icon: "tool" },
  { id: "teacher", label: "Sunday School Teacher", text: "Teach at Iqra Sunday School.", icon: "book" },
  { id: "events", label: "Event/Project Management", text: "Plan and run community events and projects.", icon: "clipboard" },
  { id: "general", label: "General", text: "Wherever help is needed most.", icon: "hand" },
]

export const newsletter = {
  // The masjid's VerticalResponse list. Only the email address is required there.
  action: "https://oi.vresp.com?fid=6bfec0899d",
  promise: "We do not share your information with anyone.",
}

export const sources = {
  contact: "https://www.carymasjid.org/contact-us/",
  volunteer: "https://www.carymasjid.org/volunteer1/",
  mailingList: "https://www.carymasjid.org/mailing-list/",
}
