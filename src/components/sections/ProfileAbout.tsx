import { FaCloud, FaCogs, FaMapMarkerAlt, FaServer, FaShieldAlt } from 'react-icons/fa';
import { personalInfo } from '../../data/personal';
import SectionHeading from '../ui/SectionHeading';

const quickFacts = [
  { label: 'Degree', value: 'B.Tech CSE (AI & ML)' },
  { label: 'CGPA', value: '8.13 / 10' },
  { label: 'Internship', value: 'AICTE AWS Intern' },
  { label: 'Focus', value: 'DevOps • Cloud • SRE' },
];

export default function ProfileAbout() {
  const highlights = [
    {
      icon: <FaCloud className="text-xl text-primary-500" />,
      badgeBg: 'bg-primary-500/12 border-primary-500/20',
      title: 'AWS & Cloud Infrastructure',
      description: 'Designing VPC networks, EC2, Lambda, S3, CloudFront, and least-privilege IAM.',
    },
    {
      icon: <FaCogs className="text-xl text-accent-500" />,
      badgeBg: 'bg-accent-500/12 border-accent-500/20',
      title: 'DevSecOps & GitOps',
      description: 'Automating Terraform, Ansible, K3s, Jenkins, Trivy, SonarQube, and ArgoCD pipelines.',
    },
    {
      icon: <FaServer className="text-xl text-emerald-500" />,
      badgeBg: 'bg-emerald-500/12 border-emerald-500/20',
      title: 'Full-Stack & Backend APIs',
      description: 'Engineering Node.js, Express, TypeScript, PostgreSQL, MongoDB, and Redis systems.',
    },
    {
      icon: <FaShieldAlt className="text-xl text-amber-500" />,
      badgeBg: 'bg-amber-500/12 border-amber-500/20',
      title: 'Monitoring & Reliability',
      description: 'Observability with Prometheus, Grafana, Alertmanager, Loki, Tempo, and Elastic APM.',
    },
  ];

  return (
    <section id="about" className="section-container relative">
      <SectionHeading title="About Me" subtitle="Engineering profile" />

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Bento Tile 1: Portrait Card */}
        <div className="bento-card group relative overflow-hidden rounded-3xl lg:col-span-5">
          <div className="relative h-88 w-full sm:h-104 lg:h-full lg:min-h-104">
            <img
              src={personalInfo.avatarUrl}
              alt={`${personalInfo.name} portrait`}
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-between bg-linear-to-t from-surface-950/90 via-surface-950/25 to-transparent p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                  <FaMapMarkerAlt className="text-accent-400" />
                  Bhopal, India
                </span>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/20 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                  2027 Grad
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-white">{personalInfo.name}</h3>
                <p className="mt-1 text-sm text-white/80">{personalInfo.availability}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bento Tile 2: Main Bio & Metrics */}
        <div className="bento-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <div>
            <h3 className="mb-4 font-display text-2xl font-bold leading-tight text-surface-900 dark:text-white md:text-3xl">
              Automating <span className="gradient-text">cloud infrastructure</span> &amp;{' '}
              production systems
            </h3>

            <div className="mb-7 space-y-4 text-sm leading-relaxed text-surface-600 dark:text-surface-400 sm:text-base">
              <p>
                I am a Computer Science undergraduate (AI &amp; ML, Class of 2027) at IES College of
                Technology, Bhopal, focused on AWS cloud infrastructure, DevSecOps automation, and
                scalable backend engineering.
              </p>
              <p>
                From provisioning multi-subnet AWS VPCs and Bastion networks to building end-to-end
                GitOps platforms with Terraform, Ansible, K3s, Jenkins, Trivy, SonarQube, and ArgoCD,
                I turn manual infrastructure tasks into reproducible, observable workflows.
              </p>
              <p>
                Alongside cloud &amp; SRE tooling, I engineer full-stack and backend applications
                using Node.js, TypeScript, Express, React, PostgreSQL, MongoDB, and Redis—backed by
                hands-on AWS internship experience at EWB Courses.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border border-surface-200/80 bg-surface-50/90 px-4 py-3 dark:border-white/8 dark:bg-white/4"
              >
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-surface-500 dark:text-surface-400">
                  {fact.label}
                </div>
                <div className="mt-1 font-display text-sm font-bold text-surface-900 dark:text-white">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bento Row 2: 4 Capability Tiles */}
        {highlights.map((item) => (
          <div
            key={item.title}
            className="bento-card group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-400/50 sm:col-span-1 lg:col-span-3"
          >
            <div
              className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${item.badgeBg} transition-transform duration-300 group-hover:scale-110`}
            >
              {item.icon}
            </div>
            <h4 className="mb-1.5 font-display text-base font-bold text-surface-900 dark:text-white">
              {item.title}
            </h4>
            <p className="text-xs leading-relaxed text-surface-600 dark:text-surface-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
