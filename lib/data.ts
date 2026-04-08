import type { IconType } from "react-icons";
import { SiFigma, SiFramer, SiRive } from "react-icons/si";
import { FiFilm, FiImage, FiPenTool } from "react-icons/fi";
import { HiOutlineColorSwatch, HiOutlineDeviceMobile, HiOutlineGlobeAlt } from "react-icons/hi";

export type Service = {
  title: string;
  description: string;
  icon: IconType;
};

export type Tool = {
  title: string;
  description: string;
  icon: IconType;
};

export type Project = {
  title: string;
  description: string;
  category: "website" | "app" | "graphic" | "dashboard";
  imageUrl: string;
  href: string;
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Tools", href: "#tools" },
  { label: "Contact", href: "#contact" }
] as const;

export const services: Service[] = [
  {
    title: "UI/UX Design",
    description: "Design systems, wireframes, and high-fidelity UI with a strong UX foundation.",
    icon: HiOutlineColorSwatch
  },
  {
    title: "Web Design",
    description: "Responsive websites that look premium and convert—built for clarity and speed.",
    icon: HiOutlineGlobeAlt
  },
  {
    title: "App Design",
    description: "Mobile-first product design with smooth flows, micro-interactions, and consistency.",
    icon: HiOutlineDeviceMobile
  }
];

export const projects: Project[] = [
  {
    title: "Lootrix Live",
    description: "Gaming website UI with a bold hero, clean sections, and strong visual hierarchy.",
    category: "website",
    imageUrl:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    href: "https://lootrix.live/"
  },
  {
    title: "CineWave",
    description: "Premium OTT-style UI built with modern layout and strong content discovery patterns.",
    category: "website",
    imageUrl:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
    href: "https://website-eta-sandy-81.vercel.app/"
  },
  {
    title: "HRMS Dashboard",
    description: "Admin dashboard experience with data-heavy screens and clear information architecture.",
    category: "dashboard",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    href: "https://hrms.swwebapps.com/"
  },
  {
    title: "Restaurant Landing",
    description: "Warm, conversion-focused website layout with menu highlights and strong CTAs.",
    category: "website",
    imageUrl:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    href: "https://example.com/"
  },
  {
    title: "Travel App UI",
    description: "Mobile app concept with onboarding, search, and booking flows.",
    category: "app",
    imageUrl:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80",
    href: "https://example.com/"
  },
  {
    title: "Poster & Social Creatives",
    description: "Graphic design set for campaigns—typography, layout, and color composition.",
    category: "graphic",
    imageUrl:
      "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1200&q=80",
    href: "https://example.com/"
  }
];

export const tools: Tool[] = [
  {
    title: "Figma",
    description: "Design systems, components, and interactive prototypes.",
    icon: SiFigma
  },
  {
    title: "Framer",
    description: "Interactive prototypes and fast, polished landing pages.",
    icon: SiFramer
  },
  {
    title: "Illustrator",
    description: "Vector icons, illustrations, and brand assets.",
    icon: FiPenTool
  },
  {
    title: "Photoshop",
    description: "Image editing, mockups, and marketing creatives.",
    icon: FiImage
  },
  {
    title: "Animate CC",
    description: "Motion concepts and lightweight UI animations.",
    icon: FiFilm
  },
  {
    title: "Rive",
    description: "Real-time interactive animations for product UI.",
    icon: SiRive
  }
];

