import { Code, Palette, Server, Zap, ShoppingCart, BarChart3, Lock, Database, CreditCard, Rocket } from 'lucide-react'
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

// Here I have to provide LinkedIn URL.
export const socialIcons = [
  {
    label: 'GitHub',
    href: 'https://github.com/tanveer-habib',
    icon: GithubIcon,
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: LinkedinIcon,
  },
  {
    label: 'Email',
    href: 'mailto:92tanveer94478@gmail.com',
    icon: Mail,
  },
]

export const profile = {
  name: "Tanveer Habib",
  title: "Full-Stack Developer",
  subtitle: "Next.js • React • Node.js",
  location: "Khyber Pakhtunkhwa, Pakistan",
  since: "Building since Jan 2025",
  tagline:
    "Building modern, responsive, and scalable web applications with Next.js and the MERN stack.",
  heroImage: "/images/hero.jpg",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  paragraphs: [
    "I'm a self-taught Full-Stack Developer who began my web development journey in January 2025. Since then, I've been building modern web applications using Next.js, React, Node.js, Express.js, and MongoDB, learning primarily through official documentation and hands-on projects.",
    "I enjoy building responsive, user-focused applications that solve real problems — from complete e-commerce checkouts to role-based dashboards. I'm currently open to remote internships and freelance work where I can contribute, keep learning, and grow as a developer.",
  ],
  stats: [
    { label: "Coding since", value: "2025" },
    { label: "Projects built", value: "4+" },
    { label: "Currently", value: "12th grade" },
  ],
};

export const skills = [
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "Next.js API Routes"],
  },
  {
    category: "Database",
    items: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma ORM"],
  },
  {
    category: "Authentication",
    items: ["JWT", "Clerk"],
  },
  {
    category: "Payments",
    items: ["Stripe", "Cash on Delivery"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Vercel"],
  },
];

export const services = [
  {
    icon: Code,
    title: "Full Stack Web Development",
    description: "End-to-end web apps frontend, backend, and database, built and deployed together.",
  },
  {
    icon: Palette,
    title: "React & Next.js Development",
    description: "Fast, SEO-friendly interfaces built with modern React and Next.js patterns.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Development",
    description: "Product catalogs, carts, checkout, and Stripe or COD payment flows.",
  },
  {
    icon: BarChart3,
    title: "Admin Dashboard Development",
    description: "Role based dashboards for managing products, orders, and content.",
  },
  {
    icon: Server,
    title: "Backend API Development",
    description: "REST APIs with Node.js/Express or Next.js API routes, built for real data.",
  },
  {
    icon: Lock,
    title: 'Authentication & Authorization',
    description: 'Implement secure authentication and role-based access control using JWT and Clerk.',
  },
  {
    icon: Palette,
    title: 'Figma to Next.js',
    description: 'Convert Figma designs into clean, responsive, and production-ready Next.js applications.',
  },
  {
    icon: Database,
    title: 'Database Design & Integration',
    description: 'Design and integrate MongoDB and PostgreSQL databases using Mongoose and Prisma ORM.',
  },
  {
    icon: CreditCard,
    title: 'Payment Integration',
    description: 'Integrate Stripe payments and Cash on Delivery (COD) workflows seamlessly.',
  },
  {
    icon: Zap,
    title: 'Performance & Optimization',
    description: 'Optimize applications for performance, SEO, accessibility, and excellent user experience.',
  },
  {
    icon: Rocket,
    title: 'Deployment & Maintenance',
    description: 'Deploy applications using Vercel and provide ongoing improvements and maintenance.',
  },
];

export const whyWorkWithMe = [
  {
    icon: Code,
    title: "Real-world projects",
    description: "Every project here is a full application I built end to end, not a tutorial clone.",
  },
  {
    icon: Code,
    title: "Clean, maintainable code",
    description: "Organized components, sensible structure, and code meant to be read by someone else.",
  },
  {
    icon: Code,
    title: "Responsive by default",
    description: "Every layout is built and checked across mobile, tablet, and desktop.",
  },
  {
    icon: Code,
    title: "Still learning, on purpose",
    description: "I read the docs, not just tutorials, and I ask when I don't know something.",
  },
  {
    icon: Code,
    title: "Clear communication",
    description: "Straightforward updates on progress, blockers, and timelines no surprises.",
  },
];

// Here I have to provide LinkedIn URL, Upwork URL, and Fiverr URL.
export const socialLinks = [
  {
    label: 'GitHub',
    icon: "/logos/GitHub.png",
    url: 'https://github.com/tanveer-habib',
  },
  {
    label: 'LinkedIn',
    icon: "/logos/LinkedIn.png",
    url: '#',
  },
  {
    label: 'Email',
    icon: "/logos/Email.png",
    url: 'mailto:92tanveer94478@gmail.com',
  },
  {
    label: 'Upwork',
    icon: "/logos/Upwork.png",
    url: '#',
  },
  {
    label: 'Fiverr',
    icon: "/logos/Fiverr.png",
    url: '#',
  },
  {
    label: 'whatsApp',
    icon: "/logos/WhatsApp.png",
    url: 'https://wa.me/03049294478',
  }
];

export const sectionLinks = [
  { label: 'Home', href: '#' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];