const scienceOfAppsCertificate = (title, slug, options = {}) => ({
  title,
  issuer: "Science of Apps",
  issueDate: "2026-12-06",
  description: options.description || `For demonstrating proficiency in ${title}, having passed the Science of Apps skill test.`,
  distinction: true,
  score: options.score || "100%",
  image: `/images/certificates/${slug}.jpg`,
  category: options.category || "Web development"
});

const certificateRecords = [
  scienceOfAppsCertificate("Full-Stack Web Development", "science-of-apps-full-stack-web-development"),
  scienceOfAppsCertificate("HTML and CSS Fundamentals", "science-of-apps-html-css-fundamentals"),
  scienceOfAppsCertificate("Java Script Certification", "science-of-apps-java-script-certification", {
    description: "For demonstrating command of core JavaScript, asynchronous code, and browser scripting, having passed the Science of Apps skill test."
  }),
  scienceOfAppsCertificate("API Design and Integration", "science-of-apps-api-design-integration"),
  scienceOfAppsCertificate("TypeScript Fundamentals", "science-of-apps-typescript-fundamentals"),
  scienceOfAppsCertificate("Back-End Development", "science-of-apps-back-end-development"),
  scienceOfAppsCertificate("Java Programming", "science-of-apps-java-programming", { category: "Programming" }),
  scienceOfAppsCertificate("Python Programming", "science-of-apps-python-programming", { category: "Programming" }),
  scienceOfAppsCertificate("Node.js Development", "science-of-apps-nodejs-development"),
  scienceOfAppsCertificate("Front-End Development", "science-of-apps-front-end-development"),
  scienceOfAppsCertificate("Responsive Web Design", "science-of-apps-responsive-web-design"),
  scienceOfAppsCertificate("UX/UI Design Fundamentals", "science-of-apps-ux-ui-design-fundamentals", { category: "Design" }),
  scienceOfAppsCertificate("React Developer", "science-of-apps-react-developer"),
  scienceOfAppsCertificate("JavaScript Fundamentals", "science-of-apps-javascript-fundamentals", { score: "90%" }),
  {
    title: "Full-Stack Development 101",
    issuer: "Simplilearn SkillUp",
    issueDate: "2026-12-07",
    credentialId: "11129781",
    description: "Successfully completed the online course Full-Stack Development 101.",
    image: "/images/certificates/simplilearn-full-stack-development-101.jpg",
    category: "Web development"
  },
  {
    title: "Cyber Security Beginner Course",
    issuer: "Simplilearn SkillUp",
    issueDate: "2026-12-07",
    credentialId: "11130049",
    description: "Successfully completed the online course Cyber Security Beginner Course.",
    image: "/images/certificates/simplilearn-cyber-security-beginner-course.jpg",
    category: "Cybersecurity"
  },
  {
    title: "Introduction to Computer Fundamentals Online Course",
    issuer: "Simplilearn SkillUp",
    issueDate: "2026-12-07",
    credentialId: "11131812",
    description: "Successfully completed the online course Introduction to Computer Fundamentals Online Course.",
    image: "/images/certificates/simplilearn-computer-fundamentals.jpg",
    category: "Computing"
  },
  {
    title: "STEM Education Training Program in Electronics",
    issuer: "Debre Berhan University STEM Center",
    issueDate: "2025-05-30",
    dateLabel: "March 1–May 30, 2025",
    description: "Certificate of participation for completing the Science, Technology, Engineering, and Mathematics (STEM) Education Training Program in Electronics, held at Debre Berhan University STEM Center in collaboration with University Industry Linkage and Technology Transfer.",
    image: "/images/certificates/debre-berhan-stem-electronics-training-2025.png",
    category: "STEM · Electronics"
  },
  {
    title: "Galactic Problem Solver — 2026 NASA Space Apps Challenge",
    issuer: "NASA Space Apps Challenge",
    issueDate: "2026-11-15",
    dateLabel: "November 14–15, 2026",
    description: "For outstanding participation and efforts to address challenges we face on Earth and in space.",
    image: "/images/certificates/nasa-space-apps-2026-galactic-problem-solver.jpg",
    category: "Space Science"
  }
];

// This explicit list is the source of the public display order.
const certificateDisplayOrder = [
  // Featured certificates
  "STEM Education Training Program in Electronics",
  "Galactic Problem Solver \u2014 2026 NASA Space Apps Challenge",
  // Development learning progression
  "HTML and CSS Fundamentals",
  "JavaScript Fundamentals",
  "Java Script Certification",
  "Responsive Web Design",
  "UX/UI Design Fundamentals",
  "Front-End Development",
  "React Developer",
  "Node.js Development",
  "Back-End Development",
  "API Design and Integration",
  "TypeScript Fundamentals",
  "Full-Stack Web Development",
  "Full-Stack Development 101",
  "Java Programming",
  "Python Programming",
  // Cybersecurity & Computing: append future computing/security records here.
  "Introduction to Computer Fundamentals Online Course",
  "Cyber Security Beginner Course"
];

const certificateRecordsByTitle = new Map(certificateRecords.map((certificate) => [certificate.title, certificate]));
const orderedCertificates = certificateDisplayOrder.map((title) => certificateRecordsByTitle.get(title));

if (
  certificateRecords.length !== certificateDisplayOrder.length ||
  new Set(certificateDisplayOrder).size !== certificateDisplayOrder.length ||
  orderedCertificates.some((certificate) => !certificate)
) {
  throw new Error("Certificate display order must include each static record exactly once.");
}

export const certificates = orderedCertificates;
