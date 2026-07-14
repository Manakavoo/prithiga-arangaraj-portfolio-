import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  Code2,
  Database,
  BarChart3,
  Cloud,
  Layers,
  LucideIcon,
} from "lucide-react";

export const socialIconMap: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  twitter: Twitter,
  leetcode: Code2,
};

export const skillIconMap: Record<string, LucideIcon> = {
  code: Code2,
  database: Database,
  chart: BarChart3,
  cloud: Cloud,
  layers: Layers,
};
