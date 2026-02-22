const home = {
  name: "Seng Mouyheang",
  title: "Aspiring Front-end Developer & UI/UX Designer",
  subtitle: "Likes to create beautiful simplistic web applications design. Enthusiastic in exploring new technologies and expanding programming knowledge.",
  link: "https://drive.google.com/file/d/1ph4YCfaUheE--DNVev9DmhEJAkblzmC2/view?usp=sharing",
};

const about = {
  description:
    "Hello, I'm Mouyheang! I’m an undergraduate Computer Science student at the American University of Phnom Penh with a strong interest in front-end development and artificial intelligence. I enjoy writing short code snippets to practice problem-solving concepts and enhance my logical thinking and creativity. I’m motivated to continuously learn new technologies and improve my skills in order to contribute to meaningful and impactful projects.\n\nCurrently, I’m looking for opportunities to gain real-world experience through projects, internships, and collaborative work.",
  education: [
    {
      title: "American University of Phnom Penh",
      location: "Phnom Penh, Cambodia",
      year: "2023 - Present",
      degree: "Bachelor of Information Technology Management",
    },
    {
      title: "Fort Hays State University (Dual Degree Program)",
      location: "Kansas, United States",
      year: "2023 - Present",
      degree: "Bachelor of Science in Computer Science",
    },
    {
      title: "Toul Tum Poung High School",
      location: "Phnom Penh, Cambodia",
      year: "2012 - 2022",
      degree: "Diploma of Baccalaureate Certificate",
    },
  ],
};

const skill = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React", level: 75 },
      { name: "HTML5 & CSS3", level: 85 },
      { name: "JavaScript", level: 75 },
      { name: "Tailwind CSS", level: 70 },
    ],
  },
  {
    title: "Database & Tools",
    skills: [
      { name: "MySQL", level: 70 },
      { name: "MongoDB", level: 70 },
      { name: "Git", level: 85 },
      { name: "Github", level: 85 },
    ],
  },
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", level: 85 },
      { name: "JavaScript", level: 75 },
      { name: "Java", level: 75 },
      { name: "C++", level: 75 },
    ],
  },
];

const projects = [
  {
    title: "Mood Tracker",
    description:
      "A cozy, user-friendly platform designed to help users monitor their mental well-being through mood, sleep, hydration, exercise, and social activity tracking.",
    tech: ["HTML", "CSS", "JavaScript", "PHP"],
    link: "https://mseng2.infprojects.fhsu.edu/blumi/",
  },
  {
    title: "To do List Application",
    description:
      "A simplicit minimal task management application that allows user to manage and keep track of their task at hands by creating, editting, deleting, and filtering tasks.",
    tech: ["React", "Firebase", "Tailwind CSS"],
    link: "https://todo-list-application-30a95.web.app/",
  },
  {
    title: "Photo Diary",
    description:
      "A small photo bookscrap website for a university accessment that display some pictures taken by me.",
    tech: ["HTML", "CSS", "Express JS", "Handlebars", "Vercel"],
    link: "https://photo-scrapbook.vercel.app/",
  },
  {
    title: "Portfolio",
    description:
      "A simple portfolio for displaying my academic background, skills, projects, and interests.",
    tech: ["React", "Github Page", "Tailwind CSS"],
    link: "https://seng-mouyheang.github.io/portfolio/",
  },
];

module.exports = {
  home,
  about,
  skill,
  projects,
};
