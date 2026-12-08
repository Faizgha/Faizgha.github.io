// All site content lives here. Edit this file to update the site; no HTML/CSS changes needed.
//
// Door fields: optional `image: "assets/testing.jpg"` shows a photo at the top of that door's room,
// and optional `gallery: [{ src, alt, pos? }]` shows a "Highlights" row at the bottom.
// Project fields (only `title` is required; empty fields are simply not shown):
//   { title, description, tags: [], image: "assets/x.png", links: [{ label, url }], date, role }

// EMOVE photos are shared by the Web Development and Leadership rooms.
// pos = crop focus for the gallery tile (CSS object-position).
const emove = {
  team: { src: "assets/leadership.jpg", alt: "UMS team at the EMOVE Innovation Competition holding a cheque and trophy", pos: "50% 50%" },
  slide: { src: "assets/emove-slide.jpg", alt: "EMOVE special award announcement screen listing the winning teams, including EcoLogXpress Team from UMS", pos: "50% 39%" },
  selfie: { src: "assets/emove-selfie.jpg", alt: "Selfie holding an EMOVE goodie bag" },
};

export const site = {
  name: "Ahmad Faiz",
  fullName: "Ahmad Faiz Ghazali bin Amran",
  tagline: "I build & break software",
  email: "faiz37492@gmail.com",
  linkedin: "https://www.linkedin.com/in/ahmad-faiz-ghazali-amran-15261127b/",
  photo: "assets/photo.png",
  roles: ["Software Tester", "Web Developer", "Mobile Developer", "Software Engineer"],
  availability: { from: "22 Feb 2027", to: "6 Aug 2027" },

  doors: [
    {
      id: "testing",
      name: "Software Testing",
      color: "green",
      skills: ["Manual Testing", "Test Cases", "QA"],
      intro: "Finding what breaks before users do.",
      evidence: [
        "Malaysia Testing Cup (MSTB) – Pre-Qualifier, World's Best Tester Competition (14 Nov 2026)",
        "Software Testing coursework, Bachelor of Computer Science (Software Engineering), UMS",
      ],
      kind: "projects",
      projects: [],
    },
    {
      id: "web",
      name: "Web Development",
      color: "orange",
      skills: ["JavaScript", "HTML", "CSS"],
      intro: "Building for the browser, from layout to logic.",
      evidence: [
        "JavaScript and HTML for web interfaces",
        "Hackathon participation and a summer project on Devpost",
      ],
      kind: "projects",
      gallery: [emove.team, emove.slide, emove.selfie],
      projects: [
        {
          title: "MyHafazan",
          description: "A tahfiz (Quran memorisation) school app for admins, ustaz/ustazah, students and parents. It tracks tasmik and murajaah by mushaf page, attendance check-in, goals, quizzes, badges, streaks and a leaderboard, in Bahasa Melayu and English. The picture is the dashboard design.",
          image: "assets/myhafazan.jpg",
          tags: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
          role: "Final-year project",
        },
        {
          title: "KampungLink",
          description: "A website for a village community.",
          role: "Group course project, UMS",
        },
        {
          title: "Solar Delivery Tracking Website",
          description: "A website for tracking goods deliveries made by a solar-powered vehicle, with the truck's location pin-pointed so you can see where it is.",
          tags: ["Web", "Solar", "Location tracking"],
        },
      ],
    },
    {
      id: "apps",
      name: "Application Development",
      color: "navy",
      skills: ["Flutter", "Python", "C++"],
      intro: "Apps that run on phones and desktops.",
      evidence: [
        "Flutter for cross-platform mobile apps",
        "Python and C++ for coursework and tools",
        "Final Year Project: application development",
      ],
      kind: "projects",
      projects: [
        {
          title: "Mobile Inventory Management System",
          description: "A mobile app for managing inventory.",
          role: "Group course project, UMS",
        },
        {
          title: "IoT Home Alarm System",
          description: "A home alarm system built on IoT.",
          role: "Group course project, UMS",
        },
      ],
    },
    {
      id: "leadership",
      name: "Leadership & Innovation",
      color: "ochre",
      skills: ["Leadership", "Teamwork", "Innovation"],
      image: "assets/leadership.jpg",
      gallery: [
        emove.slide,
        emove.selfie,
        { src: "assets/ytm-group.jpg", alt: "Yayasan Telekom Malaysia scholars in YTM polo shirts at a programme", pos: "50% 40%" },
        { src: "assets/ytm-beach.jpg", alt: "Yayasan Telekom Malaysia scholars taking a group selfie by the beach", pos: "50% 60%" },
        { src: "assets/ytm-night.jpg", alt: "Yayasan Telekom Malaysia scholars chatting around a table in the evening", pos: "50% 45%" },
        { src: "assets/jakmas-exco.jpg", alt: "JAKMAS Kolej Kediaman Antarabangsa Kingfisher 2025/2026 poster: Ahmad Faiz Ghazali bin Amran, EXCO Akademik dan Kepimpinan", pos: "70% 50%" },
        { src: "assets/jakmas-team.jpg", alt: "JAKMAS Kolej Kediaman Antarabangsa Kingfisher 2025/2026 committee group poster", pos: "50% 55%" },
        { src: "assets/vitel-duo.jpg", alt: "Two UMS students giving thumbs up in a school courtyard during the VITEL programme in Kota Belud" },
        { src: "assets/vitel-solo.jpg", alt: "Portrait in a UMS polo shirt at a school in Kota Belud during the VITEL programme", pos: "40% 50%" },
      ],
      intro: "Working with people, not just code.",
      evidence: [
        "Gold Award – EMOVE (Electric Mobile Vehicle) Innovation Competition, ECOLOGXPRESS Team (UMS), organised by the Ministry of Higher Education with UTHM",
        "Secretariat EXCO, Academic and Career – KKTPAR (2023–2024)",
        "Yayasan Telekom Malaysia (YTM) Scholar (2022–present)",
        "EXCO, Academic and Leadership – JAKMAS, International Kingfisher College (2025–2026)",
        "VITEL programme for school students, Kota Belud",
        "Group project during foundation studies: ranked 3rd",
      ],
      kind: "achievements",
      projects: [],
    },
  ],

  timeline: [
    {
      year: 2026,
      items: [
        { title: "Malaysia Testing Cup (MSTB)", detail: "Pre-Qualifier, World's Best Tester Competition", date: "14 Nov" },
        { title: "EXCO, Academic and Leadership – JAKMAS, International Kingfisher College", detail: "2025 – 2026" },
      ],
    },
    {
      year: 2025,
      items: [
        { title: "Gold Award – EMOVE Innovation Competition", detail: "ECOLOGXPRESS Team (UMS), Jun 2024 – Oct 2025" },
        { title: "ICDL Profile Certificate", detail: "Spreadsheets, MS Excel 2019 (ICDL Asia)", date: "Mar" },
      ],
    },
    {
      year: 2024,
      items: [
        { title: "Secretariat EXCO, Academic and Career – KKTPAR", detail: "Speaker Corner (6 Jun), Open Day (17–20 Oct), Visionary Intellectual (25–27 Oct)" },
      ],
    },
    {
      year: 2023,
      items: [
        { title: "Bachelor of Computer Science (Software Engineering)", detail: "Universiti Malaysia Sabah, CGPA 3.30" },
        { title: "Foundation in Information Technology", detail: "Universiti Malaysia Sabah, CGPA 3.75" },
      ],
    },
    {
      year: 2022,
      items: [
        { title: "SPM: 7A, 2B, 1C+", detail: "SMKA Tengku Ampuan Hajjah Afzan, Tahap, Pahang" },
        { title: "Yayasan Telekom Malaysia (YTM) Scholar", detail: "YTM Future Leaders Onboarding Program" },
      ],
    },
  ],
};
