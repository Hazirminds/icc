// Iqra Academy, from carymasjid.org: /iqra-academy-fulltime-school/, /iqra-academy-sunday-school/,
// /iqra-academy/ (school rules), /iqra-academy-waiver/, the full-time school poster, and the hiring post.
// Wording is kept as published. Some dates on the source are from earlier school years; see notes below.

export const iqra = {
  email: "iqra@carymasjid.org",
  logo: "/media/iqra/logo-mark.webp",
}

export const sunday = {
  sourceUrl: "https://www.carymasjid.org/iqra-academy-sunday-school/",
  registerUrl: "https://us.mohid.co/nc/raleigh/cary/masjid/online/membership",
  image: "/media/iqra/sunday-photo.webp",
  imageAlt: "Children sitting together in the masjid prayer hall during Iqra Sunday School",
  year: "2026–27",
  welcome:
    "We encourage you to join us in efforts to adorn the young generation with Islamic education. We pray that Allah (SWT) gives us the ability to deliver authentic and quality knowledge about our Deen.",
  eligibility: "Your child needs to be 5 years old on or before August 31, 2026.",
  firstDay: "September 13, 2026",
  lastDay: "June 6, 2027",
  classTimes: "10:00 am to 1:45 pm",
  pickup: "Parents must pick up by 1:45 pm.",
  fees: [
    { students: 1, tuition: 440 },
    { students: 2, tuition: 780 },
    { students: 3, tuition: 1020 },
    { students: 4, tuition: 1260 },
    { students: 5, tuition: 1500 },
  ],
  feeNote: "Yearly tuition includes books.",
  scholarship: "Scholarships available for needy families.",
  registrationSteps: [
    {
      title: "Parent details",
      items: [
        "Under Primary Member Information, add the primary parent’s details.",
        "Turn on “Add Family/Group Information” and enter your spouse’s details (optional).",
        "For Login ID, enter a unique username if it says Unavailable. After you register, you’ll get an email with your username and password.",
        "If you use the same email as last year, your username stays the same as last year.",
      ],
    },
    {
      title: "Student details and plan",
      items: [
        "Enter your child’s details.",
        "Membership Period(s) = 1 means one year.",
        "Sunday School Plan Type: choose the plan for your number of children.",
        "Sunday School Plan Fee Type: choose “One Time” to pay the full fee at once, or “Monthly” to split it across 9 months.",
      ],
    },
    {
      title: "Payment",
      items: [
        "One Time payments are processed immediately.",
        "Monthly payments start in September and are taken every month until May.",
        "You’ll also be charged $1 to validate your credit card.",
      ],
    },
  ],
  rules: [
    {
      title: "School time",
      items: [
        "Open every Sunday except holidays (check the calendar).",
        "Starts at 9:45 am.",
        "Snack time from 11:20 to 11:50. The school provides snacks.",
        "Students need to bring a spill-proof water bottle.",
        "School finishes at 1:45 pm after Zuhr salah. Parents must pick up children before 2:00 pm.",
      ],
    },
    {
      title: "Communication",
      items: ["Teachers and school management use WhatsApp and/or email to reach parents.", "Parents are encouraged to install WhatsApp on their phones."],
    },
    {
      title: "Textbooks",
      items: ["Students are given a textbook, workbook and notebook.", "Students need to bring pens, pencils, erasers and so on."],
    },
    {
      title: "Absence",
      items: ["Please tell the class teacher or school management if your child will be absent.", "Contact details for school management and teachers will be shared with you."],
    },
    {
      title: "Attire and dress code",
      items: [
        "All teachers and students must wear loose clothing. No see-through, tight or short clothes.",
        "Female teachers and female students over 10 must wear loose, long tops that cover their awrah.",
        "All female staff and students must have a head covering.",
        "Male staff and students are recommended to wear Islamic thobes and a cap.",
      ],
    },
    {
      title: "Mobile phones and smart watches",
      items: [
        "Phones, smart watches and game consoles are not allowed during school and must be switched off.",
        "In an emergency, students may ask to contact parents through the school phone.",
      ],
    },
  ],
  waiverSummary: [
    { title: "Participation and release", text: "Parents permit their child to take part in classes, physical activities, field trips and related events, accept the inherent risks, and release Iqra Academy, its staff and volunteers from related claims." },
    { title: "Medical consent", text: "In an emergency, staff and volunteers may seek medical treatment for the child; every effort will be made to contact the parent or emergency contact." },
    { title: "Code of conduct", text: "Children are expected to follow the school rules. Not following them may lead to disciplinary action, including suspension or expulsion." },
    { title: "Photo and video release", text: "The school may photograph and film students for its website and social media. Parents who don’t want this can submit a written request." },
  ],
  waiverUrl: "https://carymasjid.org/iqra-academy-waiver/",
  waiverNote: "Accepting the waiver while signing up for Sunday School counts as an electronic signature.",
  contacts: [
    { role: "Principal", name: "Irfan Raj", phone: "919-812-7691", tel: "+19198127691" },
    { role: "Imam", name: "Sami Kocak", phone: "248-619-6988", tel: "+12486196988" },
  ],
}

export const fullTime = {
  sourceUrl: "https://www.carymasjid.org/iqra-academy-fulltime-school/",
  registerUrl: "https://tinyurl.com/iqrafulltime",
  image: "/media/iqra/fulltime.webp",
  // Source note: the page and poster announce the 2025–26 year, with enrollment starting March 3, 2025.
  enrollment: "Enrollment for the 2025–26 school year started March 3, 2025.",
  grades: "K–8th grade",
  intro:
    "A complete education at the Cary Masjid, including the public-school curriculum, Islamic education, Hifz program and conversational Arabic.",
  goalLead: "When children graduate from Iqra Academy, our goal is that they have:",
  goalPoints: [
    "Outstanding standing in math, science, language and the other courses the Wake County Education Board requires",
    "A high level of Islamic knowledge",
    "Memorized the Quran as a Hafiz",
    "Conversational Arabic",
  ],
  goal:
    "Our academic goal is that when the children graduate from Iqra Academy, they have outstanding scholastic standing in math, science, language and other required courses by the Wake County Education Board, as well as a high level of Islamic knowledge, be a Hafiz, and have conversational-level Arabic speaking ability.",
  subjects: [
    { title: "Core", text: "Curriculum based on the North Carolina Standard Course of Study. Subjects include ELA, math, science and social studies." },
    { title: "Islam", text: "Aqeedah, Fiqh, Sira, Hadith, Tarbiyaa and Islamic history." },
    { title: "Hifz", text: "Tajweed and Quran memorization." },
    { title: "Arabic", text: "Reading, writing and conversation." },
  ],
  method:
    "Children learn with Khan Academy’s online curriculum, supervised by in-person certified teachers in each class.",
  facilities: "At the new Cary Masjid, we have outstanding school facilities and a playground for the children.",
  team: [
    { name: "Sr. Gulsangay Rashidi", role: "Principal", note: "Chief administrator at a local Islamic institution for over 12 years.", phone: "919-694-5360" },
    { name: "Sr. Sobia Estrela", role: "Teacher", note: "25 years at Cary Elementary School, “Teacher of the Year” for the last 10 years." },
    { name: "Imam Sami Kocak", role: "Islamic curriculum", note: "Leads the Islamic curriculum." },
    { name: "Shaikh Khaled Shwaiki", role: "Hifz program", note: "Leads the Hifz program." },
  ],
  guidance: ["Br. Shakil Ahmed", "Imam Sami Kocak", "Imam Khaled Shwaiki", "Br. Irfan Raj"],
  admin: { name: "Br. Shakil Ahmed", phone: "919-244-7168", tel: "+19192447168" },
  financialAid: "Financial aid available.",
  letter: [
    "Dear Parents, I am pleased to announce that at the Cary Masjid, we are starting a school offering a complete education, including the public-school curriculum, Islamic education, Hifz program, and conversational Arabic language.",
    "Our academic goal is that when the children graduate from IQRA Academy High School, they have outstanding scholastic standing in math, science, language, and other required courses by Wake County Education Board, as well as a high level of Islamic knowledge, be a Hafiz, and have conversational-level Arabic speaking ability.",
    "We are doing it because we are very concerned about the liberal environment that our children face at all public schools. In addition to focusing on excellence in education, we will be very strict about providing an Islamic moral environment.",
    "A recent report by Pew Research highlights that more and more people in the USA are leaning towards non-religious atheist beliefs; attendance at churches is declining, and liberalism is increasing. We have the same concerns about our children, and so should you. Trust me, this is a very serious issue today at all faith-based religious places, churches, and synagogues included. The best solution is to enroll them in an Islamic institution, such as the IQRA Academy at the Islamic Center of Cary.",
  ],
}

export const hiring = {
  sourceUrl: "https://www.carymasjid.org/event/iqra-academy-is-hiring/",
  position: "Elementary/Middle School ELA Teacher",
  grades: "Grades 2–8",
  location: "Cary, NC",
  start: "August 17, 2026",
  about: "Iqra Academy is a nurturing Islamic school committed to academic excellence and strong moral character.",
  duties: [
    "Teach engaging ELA lessons aligned with curriculum standards",
    "Inspire students to love reading, writing and critical thinking",
    "Integrate Islamic values into daily instruction",
    "Collaborate with a dedicated team of educators",
    "Build a positive and inclusive classroom environment",
  ],
  requirements: [
    "Bachelor’s degree in English, Education or a related field",
    "Teaching certification preferred",
    "Elementary or middle school teaching experience",
    "Strong classroom management and communication skills",
    "A role model who upholds Islamic values",
  ],
  why: ["Supportive Islamic environment", "Small class sizes", "Competitive pay and professional development", "A chance to shape young minds, academically and spiritually"],
  applyEmail: "gulsangay.rashidi@iqra.us",
}
