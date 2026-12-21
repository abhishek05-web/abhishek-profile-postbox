// All copy and links for the portfolio. Only facts Abhishek provided live here.
export const profile = {
  name: "Peraka Abhishek",
  titles: [
    "AI & Machine Learning Student",
    "Aspiring Software Developer",
    "Studentpreneur",
    "Tech Enthusiast",
  ],
  headline: "Turning Ideas Into Innovation.",
  intro:
    "I'm Peraka Abhishek, an Artificial Intelligence and Machine Learning student at Swami Vivekananda Institute of Technology. I'm passionate about technology, innovation, creativity, and problem-solving. I enjoy transforming ideas into practical projects and continuously exploring new technologies to build solutions that make a difference.",
  availability: "Open to Internship Opportunities",
  email: "abhi04594@gmail.com",
  linkedin: "https://www.linkedin.com/in/peraka-abhishek-9a67b03b8",
  github: "https://github.com/abhishek05-web",
  tagline: "Building Ideas. Creating Impact. Embracing Innovation.",
  // The owner's real profile picture.
  photoUrl: "https://i.postimg.cc/25B71Qpp/photo.jpg" as string | null,
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Goals", href: "#goals" },
  { label: "Contact", href: "#contact" },
];

export const aboutParagraphs = [
  "I'm someone who wants to grow in the technology field. I love innovation, creativity, and solving problems. I enjoy learning about emerging technologies and building solutions that actually work.",
  "I believe in taking ideas and turning them into projects through creativity, dedication, and continuous learning. I enjoy facing challenges, collaborating with others, and gaining experience through practical work and real-world tasks.",
  "My goal is to create meaningful solutions, grow professionally, and become part of the continuously evolving world of technology.",
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  specialization: "Artificial Intelligence and Machine Learning",
  institution: "Swami Vivekananda Institute of Technology",
  duration: "2025–2029",
  status: "Currently Pursuing",
};

export type Project = {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  description: string;
  points: string[];
  special?: string;
  objective: string;
  tags: string[];
  // Add the project's own links here when they are available.
  repoUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    id: "tourism",
    index: "01",
    name: "Tourism",
    subtitle: "Smart Travel and Accommodation Platform",
    description:
      "A tourism platform designed to make travelling and accommodation booking easier and more convenient.",
    points: [
      "Search for preferred travel destinations.",
      "Explore detailed information about destinations.",
      "Find and book accommodation.",
      "Select a preferred stay duration.",
      "Access accommodation and destination location details.",
      "Make online payments through the platform.",
      "Contact the service provider when issues come up.",
    ],
    objective:
      "Make travel planning, destination discovery, and accommodation booking more convenient.",
    tags: ["Travel", "Accommodation Booking", "Online Payments"],
  },
  {
    id: "civicfix",
    index: "02",
    name: "Civic-Fix",
    subtitle: "Smart Civic Problem Reporting Platform",
    description:
      "An innovative platform developed around the concept of student innovation. It aims to improve communication between citizens and municipal authorities.",
    points: [
      "Report potholes and damaged roads by uploading photographs.",
      "Submit civic problems directly through the website.",
      "Track the progress of submitted complaints.",
      "View updates when municipal authorities resolve reported issues.",
      "Report cleanliness and public maintenance problems.",
    ],
    special:
      "An AI-based image verification mechanism distinguishes genuine photographs from AI-generated images. Suspicious or AI-generated submissions are rejected, while verified real photographs are forwarded for municipal review.",
    objective:
      "Encourage citizen participation, improve municipal communication, and support cleaner and safer public spaces.",
    tags: ["Civic Tech", "AI Image Verification", "Complaint Tracking"],
  },
  {
    id: "exam",
    index: "03",
    name: "Entrance Exam Registration System",
    subtitle: "Software Engineering Team Project",
    description:
      "A website developed as part of a Software Engineering team project. The platform allows students to apply for entrance examinations through an online registration system.",
    points: [
      "Simplify entrance examination applications.",
      "Provide an organized registration interface.",
      "Make the application process convenient for students.",
    ],
    objective: "Digitize and simplify the entrance examination registration process.",
    tags: ["Online Registration", "Team Project", "Education"],
  },
];

export const experience = [
  {
    title: "College-Level Hackathons",
    points: [
      "Participated in college-level hackathons.",
      "Experienced collaborative problem-solving.",
      "Explored innovative ideas and practical solutions.",
    ],
  },
  {
    title: "Smart India Hackathon (SIH)",
    points: [
      "Participated in Smart India Hackathon.",
      "Gained exposure to innovation-driven problem-solving.",
      "Experienced teamwork and collaborative project development.",
    ],
  },
];

export const goals = [
  "Open to internship opportunities.",
  "Interested in AI and Machine Learning.",
  "Interested in Software Development.",
  "Interested in Web Development.",
  "Eager to collaborate with innovative teams.",
  "Passionate about continuous professional development.",
];
