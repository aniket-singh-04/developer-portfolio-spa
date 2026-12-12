import { FaCloud, FaCogs, FaMapMarkerAlt, FaServer, FaShieldAlt } from 'react-icons/fa';
import { personalInfo } from '../../data/personal';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import SpotlightCard from '../ui/SpotlightCard';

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
      <Reveal>
        <SectionHeading title="About Me" subtitle="System telemetry & profile" />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {/* Bento Tile 1: Portrait HUD Card */}
        <Reveal className="min-w-0 sm:col-span-2 lg:col-span-5" delayMs={60}>
          <SpotlightCard className="group h-full overflow-hidden rounded-3xl">
            <div className="relative h-80 w-full sm:h-96 lg:h-full lg:min-h-104">
              <img
                src={personalInfo.avatarUrl}
                alt={`${personalInfo.name} portrait`}
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              {/* Subtle HUD Corner Reticles */}
              <div className="pointer-events-none absolute inset-4 z-10">
                <div className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-accent-400/70" />
                <div className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-accent-400/70" />
                <div className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-accent-400/70" />
                <div className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-accent-400/70" />
              </div>

              <div className="absolute inset-0 flex flex-col justify-between bg-linear-to-t from-surface-950/90 via-surface-950/25 to-transparent p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                    <FaMapMarkerAlt className="text-accent-400" />
                    Bhopal, India
                  </span>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/20 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                    CLASS OF 2027
                  </span>
                </div>

                <div className="px-1">
                  <h3 className="font-display text-2xl font-bold text-white">{personalInfo.name}</h3>
                  <p className="mt-1 font-mono text-xs text-accent-300">{personalInfo.availability}</p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Bento Tile 2: Bio & Metrics */}
        <Reveal className="min-w-0 sm:col-span-2 lg:col-span-7" delayMs={120}>
          <SpotlightCard className="flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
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
          </SpotlightCard>
        </Reveal>

        {/* Bento Row 2: 4 Capability Tiles */}
        {highlights.map((item, idx) => (
          <Reveal key={item.title} className="min-w-0 sm:col-span-1 lg:col-span-3" delayMs={160 + idx * 60}>
            <SpotlightCard className="group h-full rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1 hover:border-primary-400/50">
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
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
