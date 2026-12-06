// Your name, title, links, the "At a glance" card, interests and the numbers box.
import { publications } from "./publications.js";

export const profile = {
  name: "Sayem Sarwar",
  shortName: "Sayem",
  role: "AI/ML Engineer & Software Engineer",
  tagline:
    "I build AI-powered apps and backend systems that people can actually use — and I do research to make AI more trustworthy.",
  about: [
    "Hi, I'm Sayem, an AI/ML and software engineer. I hold an MS in Computer Science (AI) from Troy University, Alabama, USA.",
    "I enjoy turning ideas into real products. Some things I've built: a study assistant that reads your PDFs and answers with page citations, an app that catches phishing links and emails, and a tool that teaches a database to pick its own indexes. Before grad school, I spent 1.5 years as a backend engineer shipping production APIs with Python, Flask, MySQL, Docker and AWS.",
    "I care about AI that people can trust, so my research looks at whether AI explanations hold up in healthcare and cybersecurity. I also teach. As a Graduate Teaching Assistant at Troy, I led three undergraduate classes on my own.",
    "When I'm not coding, I make YouTube videos helping students plan their path to studying in the US.",
  ],
  // Your photo (big picture at the top right).
  // Put the photo in the /public folder and write its name here, e.g. "sayem.jpg"
  // Leave "" to show the "At a glance" card instead.
  photo: "sayem.jpg",

  // Resume buttons at the top of the page.
  // Put the PDFs in /public/resumes/ . Leave file: "" to hide a button.
  resumes: [
    { label: "SWE Resume", file: "/resumes/Sayem_Sarwar_Resume_SWE.pdf" },
    { label: "AI/ML Resume", file: "/resumes/Sayem_Sarwar_Resume_AI.pdf" },
  ],
  location: "Troy, Alabama, USA",
  status: "Open to SWE, AI/ML and research roles",
  email: "sayem.sarwa.emon@gmail.com",
  links: {
    github: "https://github.com/Sarwar-Emon",
    orcid: "https://orcid.org/0009-0005-9492-9762",
    youtube: "https://www.youtube.com/@SayemEmon1",
    linkedin: "https://www.linkedin.com/in/sayem-emon",
  },
};

// The "At a glance" card (only shows if photo is "")
export const glance = [
  { label: "Now", value: "Graduate Teaching Assistant, Troy University" },
  { label: "Studying", value: "MS Computer Science (AI) · Fall 2026" },
  { label: "Focus", value: "Trustworthy & Explainable AI" },
  { label: "Latest paper", value: "IEEE TENCON 2026" },
  { label: "Looking for", value: "AI/ML Engineer & Software Engineer roles" },
];

// The tags under your About text
export const interests = [
  "AI apps & RAG",
  "Machine learning",
  "Backend & APIs",
  "Full-stack web",
  "Docker & cloud",
  "Explainable AI",
];

// The 4 numbers in the About section
export const stats = [
  { value: String(publications.length), label: "research papers" }, // counts itself
  { value: "30+", label: "students taught" },
  { value: "1.5 yrs", label: "industry SWE" },
  { value: "3.56", label: "MS GPA" },
];