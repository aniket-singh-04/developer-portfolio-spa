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
      icon: <FaCloud className="text-2xl text-primary-500" />,
      badgeBg: 'bg-primary-500/10',
      title: 'AWS & Cloud Infrastructure',
      description: 'Designing VPC networks, EC2, Lambda, S3, CloudFront, and least-privilege IAM.',
    },
    {
      icon: <FaCogs className="text-2xl text-accent-500" />,
      badgeBg: 'bg-accent-500/10',
      title: 'DevSecOps & GitOps',
      description: 'Automating Terraform, Ansible, K3s, Jenkins, Trivy, SonarQube, and ArgoCD pipelines.',
    },
    {
      icon: <FaServer className="text-2xl text-emerald-500" />,
      badgeBg: 'bg-emerald-500/10',
      title: 'Full-Stack & Backend APIs',
      description: 'Engineering Node.js, Express, TypeScript, PostgreSQL, MongoDB, and Redis systems.',
    },
    {
      icon: <FaShieldAlt className="text-2xl text-amber-500" />,
      badgeBg: 'bg-amber-500/10',
      title: 'Monitoring & Reliability',
      description: 'Observability with Prometheus, Grafana, Alertmanager, Loki, Tempo, and Elastic APM.',
    },
  ];

  return (
    <section id="about" className="section-container relative">
      <SectionHeading title="About Me" subtitle="Discover my journey" />

      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="group relative lg:col-span-5">
          <div className="relative z-10 mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-surface-200 bg-surface-50 shadow-xl dark:border-surface-700 dark:bg-surface-900 md:aspect-4/3 lg:aspect-square">
            <img
              src={personalInfo.avatarUrl}
              alt={`${personalInfo.name} portrait`}
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-between bg-linear-to-t from-black/80 via-black/20 to-transparent p-6">
              <div className="flex justify-end">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                  <FaMapMarkerAlt className="text-primary-400" />
                  Bhopal, India
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">{personalInfo.name}</h3>
                <p className="mt-1 text-sm text-white/85">{personalInfo.availability}</p>
              </div>
            </div>
          </div>

          <div className="absolute -left-5 -top-5 -z-10 h-full w-full rounded-3xl bg-primary-500/12 transition-all duration-300 group-hover:-left-3 group-hover:-top-3" />
          <div className="absolute -bottom-5 -right-5 -z-10 h-full w-full rounded-3xl bg-accent-500/12 transition-all duration-300 group-hover:-bottom-3 group-hover:-right-3" />
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <h3 className="mb-4 font-display text-2xl font-bold leading-tight text-surface-900 dark:text-white md:text-3xl">
            Automating <span className="text-primary-500">cloud infrastructure</span> and{' '}
            <span className="text-accent-500">production systems</span>
          </h3>

          <div className="mb-6 space-y-4 text-base leading-relaxed text-surface-600 dark:text-surface-400">
            <p>
              I am a Computer Science undergraduate (AI &amp; ML, Class of 2027) at IES College of
              Technology, Bhopal, focused on AWS cloud infrastructure, DevSecOps automation, and
              scalable backend engineering.
            </p>
            <p>
              From provisioning multi-subnet AWS VPCs and Bastion networks to building end-to-end
              GitOps platforms with Terraform, Ansible, K3s, Jenkins, Trivy, SonarQube, and ArgoCD,
              I enjoy turning manual operations into reproducible, observable workflows.
            </p>
            <p>
              Alongside cloud &amp; SRE tooling, I build full-stack and backend systems using
              Node.js, TypeScript, Express, React, PostgreSQL, MongoDB, and Redis—backed by hands-on
              AWS internship experience at EWB Courses.
            </p>
          </div>

          <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border border-surface-200/80 bg-white/80 px-4 py-3 shadow-xs dark:border-surface-800 dark:bg-surface-900/60"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-surface-500">
                  {fact.label}
                </div>
                <div className="mt-1 font-display text-sm font-bold text-surface-900 dark:text-white">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-surface-200/80 bg-white/80 p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-400/50 hover:shadow-md dark:border-surface-800 dark:bg-surface-900/60"
              >
                <div className={`mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.badgeBg}`}>
                  {item.icon}
                </div>
                <h4 className="mb-1 text-sm font-bold text-surface-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="text-xs leading-relaxed text-surface-500 dark:text-surface-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
