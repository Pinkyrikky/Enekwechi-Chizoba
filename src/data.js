// All the words on the site live here. Edit this file to update the content.

export const projects = [
  {
    title: "OneSitting",
    description:
      "Timed mock exams for WAEC, NECO, GCE, JAMB, Post-UTME and JUPEB, with the right answer and the reason for it on every question.",
    impact:
      "Built the whole product: the landing page, timed exam papers, marking, progress and ranking pages, and scratch-card sign-up, with Supabase handling accounts and questions.",
    technologies: ["React", "TypeScript", "Vite", "Supabase"],
    image: "/onesitting.webp",
    clean: true,
    status: "Work in progress",
    colour: "sky",
  },
  {
    title: "Ludo",
    description:
      "A cheerful Ludo game for Android and iPhone. Play friends or robots of three skill levels, with mystery power-ups on the board.",
    impact:
      "Designed and built my first mobile game, from the game rules and robot players to the 3D-style board, animal characters and sound effects.",
    technologies: ["React Native", "Expo", "TypeScript"],
    image: "/ludo.webp",
    clean: true,
    status: "Work in progress",
    colour: "cherry",
  },
  {
    title: "Scrella",
    description: "Official website for Scrella, a phone insurance company.",
    impact:
      "Developed scalable and responsive Vendor and End-User applications, improving usability for both businesses and customers.",
    technologies: ["React", "TypeScript", "Redux", "Tailwind"],
    image: "/scrella.png",
    link: "https://scrella.com",
    colour: "sky",
  },
  {
    title: "PayGym",
    description: "A web platform for managing gym memberships and schedules.",
    impact:
      "Designed and built both the main platform and Admin portal, ensuring mobile responsiveness and enhancing accessibility across devices.",
    technologies: ["React", "TypeScript", "Next.js", "Tailwind"],
    image: "/paygym.png",
    link: "https://paygymapp.com",
    colour: "cherry",
  },
  {
    title: "Bill Breeze",
    description:
      "A modern platform for managing bill payments, with extended features tailored for hospital use.",
    impact:
      "Contributed to Admin and End-User apps while assisting in designing the official website with Next.js, optimizing performance and accessibility.",
    technologies: ["React", "TypeScript", "Redux", "Tailwind"],
    image: "/billbreeze.png",
    status: "Work in progress",
    colour: "ink",
  },
  {
    title: "Gamex",
    description: "An engaging game website with dynamic interactions.",
    impact:
      "Built Admin and End-User applications with focus on clean UI/UX and efficient data handling for seamless gameplay experiences.",
    technologies: ["React", "TypeScript", "TanStack React Query", "Tailwind"],
    image: "/gamex.png",
    status: "Work in progress",
    colour: "pink",
  },
  {
    title: "Cartolink pixel-perfect challenge",
    description:
      "A pixel-perfect recreation of a Cartolink design with support for light and dark mode.",
    impact:
      "Strengthened my knowledge of theme switching, accessibility practices and pixel-perfect alignment, and of turning complex UI designs into responsive, production-ready code.",
    technologies: ["React", "TypeScript", "Tailwind"],
    image: "/cartolink.png",
    link: "https://cartolink-project-one.vercel.app/",
    colour: "sky",
  },
  {
    title: "My first portfolio",
    description: "The earlier version of this site, showcasing my skills and projects.",
    impact:
      "Designed and developed to show my professional work and my growth in frontend development.",
    technologies: ["React", "JavaScript", "Tailwind"],
    image: "/portfolio.png",
    colour: "cherry",
  },
];

export const experience = [
  {
    place: "Intbit Technologies",
    role: "Web developer, contract",
    dates: "2024 to now",
    text: "I work in a collaborative team that develops modern, responsive websites. The role has strengthened my teamwork while I apply React, TypeScript, Next.js and Tailwind CSS in real-world projects.",
  },
  {
    place: "Innov8 Space",
    role: "Web developer, intern",
    dates: "2022 to 2024",
    text: "I perfected my web development skills and advanced into React, TypeScript, Next.js and Tailwind CSS, with practical experience of building scalable and responsive web applications.",
  },
  {
    place: "Tekhub Nigeria Limited",
    role: "Industrial training",
    dates: "April to November 2019",
    text: "I deepened my knowledge of web development, learned PHP and JavaScript in more depth, and contributed to projects where I could apply my skills in practice.",
  },
  {
    place: "BSc Computer Science",
    role: "Bachelor's degree",
    dates: "2016 to 2021",
    text: "I built a strong foundation in web development alongside the core areas of computing.",
  },
];

export const skills = [
  ["Languages", "HTML, CSS, SCSS, JavaScript, TypeScript"],
  ["Interfaces", "React, Next.js, Tailwind CSS, Bootstrap"],
  ["State and data", "Redux, React Query, Zustand"],
  ["Tools", "Git, GitHub, VS Code, Visual Studio"],
];

export const contacts = [
  ["Email", "rikkypinky20@gmail.com", "mailto:rikkypinky20@gmail.com"],
  [
    "WhatsApp",
    "+234 811 933 5795",
    "https://wa.me/2348119335795?text=Hello%20Chizoba,%20I%20want%20to%20make%20an%20enquiry",
  ],
  ["Phone", "+234 708 078 6147", "tel:+2347080786147"],
  ["LinkedIn", "chizoba-enekwechi", "https://linkedin.com/in/chizoba-enekwechi"],
  ["GitHub", "pinkyrikky", "https://github.com/pinkyrikky"],
];

// The sweets in the opening screen. round: true makes a circle.
export const sweets = [
  { label: "React", colour: "cherry", big: true },
  { label: "TypeScript", colour: "ink" },
  { label: "CSS", colour: "sky", round: true },
  { label: "Next.js", colour: "white", big: true },
  { label: "Tailwind", colour: "sky" },
  { label: "HTML", colour: "cherry", round: true },
  { label: "JavaScript", colour: "white" },
  { label: "Redux", colour: "ink" },
  { label: "Git", colour: "white", round: true },
  { label: "React Query", colour: "cherry" },
  { label: "SCSS", colour: "ink", round: true },
  { label: "Zustand", colour: "sky" },
];

// What's in the thought bubble. Click it to see the next one.
export const thoughts = ["8 projects done", "4 happy clients", "5 cups of coffee"];
