// All site content lives here. Edit this file to update the site; no HTML/CSS changes needed.
//
// Project fields (only `title` is required; empty fields are simply not shown):
//   { title, description, tags: [], image: "assets/x.png", links: [{ label, url }], date, role }

export const site = {
  name: "Ahmad Faiz",
  fullName: "Ahmad Faiz Ghazali bin Amran",
  tagline: "I build & break software",
  email: "faiz37492@gmail.com",
  photo: null, // later: "assets/photo.jpg"
  roles: ["Software Tester", "Web Developer", "Flutter Developer", "Software Engineer"],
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
      projects: [],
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
      projects: [],
    },
    {
      id: "leadership",
      name: "Leadership & Innovation",
      color: "ochre",
      skills: ["Leadership", "Teamwork", "Innovation"],
      intro: "Working with people, not just code.",
      evidence: [
        "Gold Award – EMOVE (Electric Mobile Vehicle) Innovation Competition, ECOLOGXPRESS Team (UMS), organised by the Ministry of Higher Education with UTHM",
        "Secretariat EXCO, Academic and Career – KKTPAR (2023–2024)",
        "Yayasan Telekom Malaysia (YTM) Scholar (2022–present)",
        "Secretariat of JAKMAS – International Kingfisher College",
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
        { title: "Bachelor of Computer Science (Software Engineering)", detail: "Universiti Malaysia Sabah, CGPA 3.27" },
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
