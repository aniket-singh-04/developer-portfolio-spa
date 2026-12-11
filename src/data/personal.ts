import avatarImage from '../assets/my-pic.png';
import type { NavLink, SocialLink } from '../types';
import resumeFile from './Aniket-resume.pdf';

export const personalInfo = {
  name: 'Aniket Singh',
  title: 'DevOps Engineer | AWS & Cloud Infrastructure | Full Stack Developer',
  tagline:
    'Automating AWS cloud infrastructure, CI/CD pipelines, and scalable backend systems.',
  summary:
    'Computer Science undergraduate (AI & ML, 2027) with hands-on experience in AWS cloud infrastructure, Docker containerization, Kubernetes (K3s), CI/CD automation, and Infrastructure as Code (Terraform, Ansible). Built end-to-end DevSecOps pipelines with Jenkins, Trivy, SonarQube, ArgoCD, Prometheus, and Grafana alongside Node.js/TypeScript backend APIs.',
  email: 'aniketsingh.lab@gmail.com',
  phone: '+91 86014 42061',
  location: 'Bhopal, Madhya Pradesh, India',
  resumeLink: resumeFile,
  avatarUrl: avatarImage,
  availability: 'Open to DevOps, Cloud, SRE & Full-Stack roles',
};

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export const socialLinks: SocialLink[] = [
  {
    platform: 'GitHub',
    url: 'https://github.com/aniket-singh-04',
    icon: 'FaGithub',
    username: 'aniket-singh-04',
  },
  {
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/aniket-s-9aa4b825b/',
    icon: 'FaLinkedin',
    username: 'aniket-s-9aa4b825b',
  },
  {
    platform: 'Email',
    url: 'mailto:aniketsingh.lab@gmail.com',
    icon: 'FaEnvelope',
    username: 'aniketsingh.lab@gmail.com',
  },
];
