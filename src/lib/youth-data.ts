// ICC Youth, from https://www.carymasjid.org/icc-youth/ and /icc-youth-events/. Wording kept as published.
// Events and posters come from events-data (category "youth").

export const youth = {
  sourceUrl: "https://www.carymasjid.org/icc-youth/",
  logo: "/media/youth/logo.webp",
  photo: "/media/youth/group.webp",
  photoAlt: "A big group of ICC Youth brothers and sisters smiling together at a bowling alley",
  whatsappQr: "/media/youth/whatsapp-qr.webp",
  tagline: "A home for the youth of our community.",
  ages: "Brothers and sisters aged 13+",
  mission:
    "To build an active, welcoming youth community which fosters an attachment to the house of Allah and constructs a strong foundation for the future of our community.",
  vision: "To cultivate a vibrant, prominent presence within the Triangle Muslim community and nurture the next generation of leaders in this community.",
  email: "iccyouth@carymasjid.org",
  instagram: { handle: "@icc_youth_", href: "https://www.instagram.com/icc_youth_/" },
  whatsapp: "https://chat.whatsapp.com/CKPSwlH20Jc8dTQ8SeKm7m",
  donate: {
    href: "https://us.mohid.co/nc/raleigh/cary/masjid/online/donation/index/22",
    text: "Please consider donating to our fund to allow us to continue to foster programs for our Muslim youth and build a home for them in our masjid inshaAllah!",
  },
  aidFund: "https://www.gofundme.com/f/iac-youth-fund",
  resources: {
    href: "https://drive.google.com/drive/folders/13d0FpvNMgfoqKqaCgWUL13N4P-m0OVCp",
    text: "We've compiled together a set of resources for college and career planning.",
  },
  calendarHref: "/events?category=youth",
  // The two Google Photos albums embedded on the masjid's youth page. Six photos from each are shown here.
  albums: [
    {
      id: "cookout",
      label: "Youth Cookout",
      when: "August 7, 2022 at Apex Community Park, with Apex and Al Noor",
      href: "https://photos.app.goo.gl/pzTKQtuCzL6jF1s57",
      count: 83,
      photos: [
        { src: "/media/youth/cookout-1.webp", w: 1100, h: 825, alt: "Brothers lined up for prayer under the trees at the park" },
        { src: "/media/youth/cookout-2.webp", w: 825, h: 1100, alt: "Burgers on a flaming grill" },
        { src: "/media/youth/cookout-5.webp", w: 829, h: 1100, alt: "Friends holding plates of food, smiling" },
        { src: "/media/youth/cookout-3.webp", w: 1100, h: 825, alt: "A crowd of youth under the park pavilion" },
        { src: "/media/youth/cookout-6.webp", w: 829, h: 1100, alt: "A brother giving a thumbs up with his burger" },
        { src: "/media/youth/cookout-4.webp", w: 1100, h: 825, alt: "A full pavilion listening to a talk after dinner" },
      ],
    },
    {
      id: "taco",
      label: "Taco Tuesday",
      when: "July 12, 2022 at the masjid, a taco night with a halaqah",
      href: "https://photos.app.goo.gl/RQvpmtJo4nuvLkkZ9",
      count: 55,
      photos: [
        { src: "/media/youth/taco-1.webp", w: 825, h: 1100, alt: "Three friends smiling with their tacos" },
        { src: "/media/youth/taco-2.webp", w: 825, h: 1100, alt: "A brother in a red shirt cheering at the taco table" },
        { src: "/media/youth/taco-3.webp", w: 825, h: 1100, alt: "Sisters serving food at the taco bar" },
        { src: "/media/youth/taco-4.webp", w: 825, h: 1100, alt: "Youth filling their plates along the buffet" },
        { src: "/media/youth/taco-5.webp", w: 829, h: 1100, alt: "A youth speaker and the Imam talking to the group" },
        { src: "/media/youth/taco-6.webp", w: 825, h: 1100, alt: "Youth sitting together in the prayer hall for the halaqah" },
      ],
    },
  ],
  programs: [
    {
      group: "Our series",
      image: "/media/events/5113.webp",
      imageAlt: "Poster for the ICC Youth Sahaba Series",
      items: [
        { title: "Monthly Sahabi Series", text: "Companions of the prophets" },
        { title: "Monthly Siraat + Hadiths", text: "with Imam Sami" },
        { title: "Halaqah + Lecture Series", text: "featuring spiritual and local leaders" },
      ],
    },
    {
      group: "Aid and relief",
      image: "/media/events/4901.webp",
      imageAlt: "Poster for ICC Youth volunteering at Oak City Cares",
      items: [
        { title: "Volunteering", text: "Opportunities for youth and students to help out in the community" },
        { title: "Local Aid", text: "Donations and drives" },
        { title: "IAC International Aid", text: "An overseas effort to provide resources to communities in need via fundraising and service trips" },
      ],
    },
    {
      group: "Development",
      image: "/media/events/5392.webp",
      imageAlt: "Poster for the ICC Youth college admissions seminar",
      items: [
        { title: "Mentorship", text: "Tutoring and mentorship programs between members of the youth" },
        { title: "College/Career Development", text: "Workshops for resume building, interview skills, shadowing opportunities, etc." },
        { title: "Outreach", text: "Connecting with local representatives and leaders to strengthen our community" },
      ],
    },
  ],
}
