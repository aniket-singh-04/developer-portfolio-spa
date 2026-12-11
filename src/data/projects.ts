import type { Project } from '../types';
import project1Img from '../assets/project1.png';
import project2Img from '../assets/project2.png';
import project5Img from '../assets/project5.png';
import project6Img from '../assets/project6.png';
import project7Img from '../assets/project7.png';

export const projects: Project[] = [
  {
    id: 1,
    title: 'DevSecOps & GitOps Cloud Platform',
    description:
      'Automated AWS VPC and EC2 provisioning with Terraform and configured a K3s Kubernetes cluster via Ansible. Built Jenkins CI/CD pipelines with OWASP Dependency-Check, SonarQube, and Trivy vulnerability scans, plus declarative ArgoCD GitOps deployments monitored via Prometheus, Grafana, and Alertmanager.',
    techStack: [
      'Terraform',
      'Ansible',
      'K3s',
      'Jenkins',
      'Docker',
      'Trivy',
      'SonarQube',
      'OWASP',
      'ArgoCD',
      'Prometheus',
      'Grafana',
      'AWS',
    ],
    githubLink: 'https://github.com/aniket-singh-04/devops-gitops-cloud-platform',
    category: 'devops',
  },
  {
    id: 2,
    title: 'MealTap — Restaurant Ordering Platform',
    description:
      'Production-oriented QR-based restaurant ordering platform. Engineered multi-tenant REST APIs with JWT authentication, RBAC, Zod validation, and rate limiting, deployed serverless APIs on AWS Lambda and React 19 UI on CloudFront with GitHub Actions CI/CD and idempotent Razorpay webhook verification.',
    techStack: [
      'Node.js',
      'Express.js',
      'TypeScript',
      'React 19',
      'AWS Lambda',
      'EC2',
      'CloudFront',
      'GitHub Actions',
      'MongoDB',
      'Razorpay',
    ],
    githubLink: 'https://github.com/aniket-singh-04/mealtap-restaurant-platform-api',
    liveLink: 'https://mealtap.in',
    image: project2Img,
    category: 'fullstack',
  },
  {
    id: 3,
    title: 'AWS VPC Peering & Bastion Networking Lab',
    description:
      'Architected cross-VPC private networking on AWS with custom route tables and an Internet Gateway. Secured private EC2 application instances behind a public-subnet Bastion Host with verified SSH and ICMP routing.',
    techStack: [
      'AWS VPC',
      'VPC Peering',
      'EC2',
      'Route Tables',
      'Security Groups',
      'Bastion Host',
    ],
    githubLink: 'https://github.com/aniket-singh-04/aws-vpc-peering-lab',
    category: 'devops',
  },
  {
    id: 4,
    title: 'Store Rating Platform',
    description:
      'Full-stack store rating platform monorepo featuring role-based authentication, store discovery, and rating management powered by React, Vite, Node.js, Express, Prisma ORM, and PostgreSQL.',
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Prisma ORM',
      'PostgreSQL',
      'RBAC',
    ],
    githubLink: 'https://github.com/aniket-singh-04/store-rating-platform',
    category: 'fullstack',
  },
  {
    id: 5,
    title: 'Redis Real-time Leaderboard API',
    description:
      'High-performance real-time leaderboard REST API built with Express and Redis Sorted Sets (ZSET) for instant score updates, rank lookups, pagination, and neighbor queries.',
    techStack: ['Node.js', 'Express.js', 'Redis (ZSET)', 'REST API', 'JavaScript'],
    githubLink: 'https://github.com/aniket-singh-04/redis-realtime-leaderboard-api',
    category: 'backend',
  },
  {
    id: 6,
    title: 'Password Manager',
    description:
      'Secure password manager and generator that helps users generate, store, and organize credentials safely using Argon2 hashing, JWT authentication, and encrypted storage.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'JWT Authentication', 'Argon2'],
    githubLink: 'https://github.com/aniket-singh-04/Password-Manager-Generator',
    liveLink: 'https://secretmanagers.netlify.app',
    image: project5Img,
    category: 'fullstack',
  },
  {
    id: 7,
    title: 'Developer Portfolio',
    description:
      'Responsive personal portfolio built with React 19, TypeScript, and Tailwind CSS v4 showcasing AWS & DevOps infrastructure work, full-stack applications, internship experience, and certifications.',
    techStack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'React Icons'],
    githubLink: 'https://github.com/aniket-singh-04/myPortfolio',
    liveLink: 'https://aniket-kr-portfolio.netlify.app/',
    image: project1Img,
    category: 'frontend',
  },
  {
    id: 8,
    title: 'Task Tracker App',
    description:
      'Full-stack Task Planner application built with the MERN stack, featuring task creation, editing, filtering, and a clean responsive UI.',
    techStack: ['React', 'Vite', 'Tailwind CSS v4', 'Node.js', 'Express.js', 'MongoDB'],
    githubLink: 'https://github.com/aniket-singh-04/task-tracker',
    liveLink: 'https://tasks-planer.netlify.app/',
    image: project7Img,
    category: 'fullstack',
  },
  {
    id: 9,
    title: 'User Management',
    description:
      'Modern React-based user management system to create, view, and manage user details with a clean UI and responsive design.',
    techStack: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    githubLink: 'https://github.com/aniket-singh-04/User_Management',
    liveLink: 'https://users-accounts.netlify.app',
    image: project6Img,
    category: 'frontend',
  },
];
