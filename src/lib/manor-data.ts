// Le Crystal Manor, from https://www.carymasjid.org/lecrystalmanor/
// Facts on the source page: capacity 350, commercial kitchen, two reservation contacts, six photos, one video tour.
// Anything else shown on the new page (event types, time slots, next steps) is a proposal to confirm with the masjid.

export const manor = {
  name: "Le Crystal Manor",
  tagline: "Banquet Hall Reservation",
  capacity: 350,
  address: "1155 W Chatham St, Cary, NC 27511",
  sourceUrl: "https://www.carymasjid.org/lecrystalmanor/",
  video: "/media/manor/hall-tour.mp4",
}

export const manorContacts = [
  { name: "Br. Musharraf", phone: "919-649-5961", tel: "+19196495961" },
  { name: "Br. Irfan Siddiqui", phone: "919-264-6111", tel: "+19192646111" },
]

export const manorPhotos = [
  { src: "/media/manor/hall-2.webp", alt: "The hall set for a banquet, with long head tables leading to a floral stage" },
  { src: "/media/manor/hall-1.webp", alt: "Round guest tables with white covers, chandeliers and floral centrepieces" },
  { src: "/media/manor/hall-4.webp", alt: "Stage with a floral arch, blush drapes and white sofa seating" },
  { src: "/media/manor/hall-5.webp", alt: "Aisle between dressed tables leading to a rose flower wall" },
  { src: "/media/manor/hall-3.webp", alt: "Wide view of the hall with guest tables and crystal chandeliers" },
  { src: "/media/manor/hall-6.webp", alt: "Raised stage with floral arch and sofa seating, seen from the side" },
]

export const eventTypes = [
  "Wedding or walima",
  "Nikah",
  "Aqiqah",
  "Family celebration",
  "Community or non-profit",
  "Conference or business",
  "Other",
]

export const timeSlots = [
  { id: "morning", label: "Morning", hint: "Before Dhuhr" },
  { id: "afternoon", label: "Afternoon", hint: "Dhuhr to Maghrib" },
  { id: "evening", label: "Evening", hint: "After Maghrib" },
  { id: "full", label: "Full day", hint: "Most of the day" },
]
