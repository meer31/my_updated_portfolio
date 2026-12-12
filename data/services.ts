export interface Service {
  num: string;
  title: string;
  desc: string;
  tags: string[];
}

export const servicesData: Service[] = [
  {
    num: "01",
    title: "Mobile App Development",
    desc: "Building modern, responsive, cross-platform mobile applications using Flutter and Dart for Android and iOS.",
    tags: ["Flutter", "Dart", "Firebase", "Supabase", "API Integration"]
  },
  {
    num: "02",
    title: "Custom Software Development",
    desc: "Developing tailored software solutions, business management systems, and web applications that streamline workflows and solve real-world business problems.",
    tags: ["Custom Solutions", "Backend Integration", "Database Design", "REST APIs"]
  },
  {
    num: "03",
    title: "AI-Powered Solutions",
    desc: "Exploring and developing AI-powered tools and intelligent software features that automate repetitive tasks, improve productivity, and make business operations more efficient.",
    tags: ["AI Integration", "Workflow Automation", "Intelligent Tools", "API Integration"]
  },
  {
    num: "04",
    title: "Website Development",
    desc: "Creating modern, responsive business websites and landing pages that strengthen online presence and showcase products or services.",
    tags: ["Next.js", "React", "Responsive UI", "Performance & SEO", "Custom Web Apps"]
  },
  {
    num: "05",
    title: "UI/UX Design & Prototyping",
    desc: "Designing intuitive user interfaces and interactive prototypes that improve usability and create seamless digital experiences.",
    tags: ["UI/UX Design", "Interactive Prototypes", "Wireframing", "Design Systems"]
  },
  {
    num: "06",
    title: "App Maintenance & Support",
    desc: "Troubleshooting bugs, improving application performance, integrating new features, and maintaining existing software.",
    tags: ["Bug Fixing", "Performance Tuning", "Feature Updates", "Code Maintenance"]
  }
];
