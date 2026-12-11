import type { SkillCategory } from "../types";
import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiTailwindcss,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiGithubactions,
  SiPm2,
  SiMongodb,
  SiRedis,
  SiGithub,
  SiPostman,
  SiNginx,
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiAnsible,
  SiJenkins,
  SiHelm,
  SiPrometheus,
  SiGrafana,
  SiPostgresql,
  SiPrisma,
  SiLinux,
} from "react-icons/si";

import {
  FaCode,
  FaAws,
  FaJava,
  FaDatabase,
  FaServer,
  FaCloud,
  FaShieldAlt,
  FaChartLine,
  FaCogs,
  FaNetworkWired,
  FaTools,
} from "react-icons/fa";
import { MdPayment } from "react-icons/md";

export const profileSkillCategoriesClean: SkillCategory[] = [
  {
    title: "Cloud Platforms (AWS)",
    icon: FaAws,
    color: "from-orange-500 to-amber-400",
    skills: [
      { name: "AWS EC2", icon: FaAws },
      { name: "AWS VPC & Peering", icon: FaNetworkWired },
      { name: "AWS Lambda", icon: FaCloud },
      { name: "AWS S3 & CloudFront", icon: FaAws },
      { name: "AWS ECR & IAM", icon: FaShieldAlt },
      { name: "Security Groups & Route Tables", icon: FaNetworkWired },
    ],
  },

  {
    title: "DevOps, IaC & GitOps",
    icon: FaCogs,
    color: "from-sky-500 to-cyan-400",
    skills: [
      { name: "Docker", icon: SiDocker },
      { name: "Kubernetes (K3s)", icon: SiKubernetes },
      { name: "Helm", icon: SiHelm },
      { name: "Terraform", icon: SiTerraform },
      { name: "Ansible", icon: SiAnsible },
      { name: "ArgoCD", icon: FaCogs },
      { name: "Jenkins", icon: SiJenkins },
      { name: "GitHub Actions (CI/CD)", icon: SiGithubactions },
    ],
  },

  {
    title: "Security & Quality",
    icon: FaShieldAlt,
    color: "from-rose-500 to-pink-400",
    skills: [
      { name: "Trivy", icon: FaShieldAlt },
      { name: "SonarQube", icon: FaShieldAlt },
      { name: "OWASP Dependency-Check", icon: FaShieldAlt },
      { name: "JWT & RBAC", icon: FaShieldAlt },
      { name: "Argon2 & Rate Limiting", icon: FaShieldAlt },
    ],
  },

  {
    title: "Monitoring & Systems",
    icon: FaChartLine,
    color: "from-amber-500 to-yellow-400",
    skills: [
      { name: "Prometheus", icon: SiPrometheus },
      { name: "Grafana", icon: SiGrafana },
      { name: "Alertmanager", icon: FaChartLine },
      { name: "Loki & Tempo", icon: FaChartLine },
      { name: "Elastic APM", icon: FaChartLine },
      { name: "Nginx", icon: SiNginx },
      { name: "Linux (Ubuntu)", icon: SiLinux },
      { name: "PM2", icon: SiPm2 },
    ],
  },

  {
    title: "Backend, APIs & Databases",
    icon: FaServer,
    color: "from-emerald-500 to-teal-400",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs & Zod", icon: FaServer },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma ORM", icon: SiPrisma },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Redis (ZSET)", icon: SiRedis },
      { name: "SQL", icon: FaDatabase },
    ],
  },

  {
    title: "Languages & Frontend",
    icon: FaCode,
    color: "from-blue-500 to-indigo-400",
    skills: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "Java", icon: FaJava },
      { name: "React.js", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Vite", icon: SiVite },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
    ],
  },

  {
    title: "Tools & Integrations",
    icon: FaTools,
    color: "from-purple-500 to-indigo-500",
    skills: [
      { name: "Git & GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "Razorpay Integration", icon: MdPayment },
      { name: "VS Code & Cursor IDE", icon: FaCode },
    ],
  },
];
