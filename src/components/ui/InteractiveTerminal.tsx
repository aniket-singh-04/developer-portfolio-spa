import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { FaTerminal } from 'react-icons/fa';
import { experiences } from '../../data/experience';
import { personalInfo, socialLinks } from '../../data/personal';
import { profileCertificates, profileEducation } from '../../data/profileEducation';
import { profileSkillCategoriesClean } from '../../data/profileSkills';
import { projects } from '../../data/projects';

interface TerminalEntry {
  id: number;
  command: string;
  lines: { text: string; tone?: 'muted' | 'accent' | 'success' | 'warn' | 'default' }[];
  action?: { label: string; sectionId: string };
}

const PRESET_COMMANDS = [
  'whoami',
  'kubectl get pods',
  'ls projects',
  'cat skills.yaml',
  'cat exp.log',
  'help',
];

function scrollToSection(sectionId: string) {
  const el = document.querySelector(sectionId);
  el?.scrollIntoView({ behavior: 'smooth' });
}

function evaluateCommand(rawInput: string): Omit<TerminalEntry, 'id'> | 'CLEAR' {
  const trimmed = rawInput.trim();
  const lower = trimmed.toLowerCase();

  if (lower === 'clear' || lower === 'cls') {
    return 'CLEAR';
  }

  if (lower === 'help' || lower === '?') {
    return {
      command: trimmed,
      lines: [
        { text: 'Available commands:', tone: 'accent' },
        { text: '  whoami            — Profile, degree & role target' },
        { text: '  kubectl get pods  — Core platforms & deployed services' },
        { text: '  ls projects       — List all portfolio projects' },
        { text: '  cat skills.yaml   — Inspect cloud, DevOps & full-stack stack' },
        { text: '  cat exp.log       — Read AWS internship experience' },
        { text: '  cat edu.json      — View academic history & CGPA' },
        { text: '  certs             — List verified certifications' },
        { text: '  contact           — Email, GitHub & LinkedIn links' },
        { text: '  goto <section>    — Scroll to about|experience|skills|projects|contact' },
        { text: '  clear             — Reset terminal buffer', tone: 'muted' },
      ],
    };
  }

  if (lower === 'whoami') {
    return {
      command: trimmed,
      lines: [
        { text: `${personalInfo.name} — ${personalInfo.title}`, tone: 'accent' },
        { text: `location : ${personalInfo.location}` },
        { text: `degree   : B.Tech CSE (AI & ML), 2023–2027 | CGPA 8.13/10` },
        { text: `status   : ${personalInfo.availability}`, tone: 'success' },
      ],
      action: { label: 'Jump to #about →', sectionId: '#about' },
    };
  }

  if (lower === 'kubectl get pods' || lower === 'pods' || lower === 'k get pods') {
    return {
      command: trimmed,
      lines: [
        { text: 'NAMESPACE   NAME                        READY   STATUS    STACK', tone: 'muted' },
        { text: 'prod-gitops devops-gitops-platform      1/1     Synced    Terraform • K3s • ArgoCD', tone: 'success' },
        { text: 'prod-app    mealtap-serverless-api      1/1     Running   AWS Lambda • TS • Razorpay', tone: 'success' },
        { text: 'net-lab     aws-vpc-peering-bastion     1/1     Verified  VPC Peering • Bastion • EC2', tone: 'success' },
        { text: 'prod-app    store-rating-monorepo       1/1     Running   React • Prisma • PostgreSQL', tone: 'success' },
        { text: 'prod-cache  redis-leaderboard-api       1/1     Running   Node.js • Express • Redis ZSET', tone: 'success' },
      ],
      action: { label: 'Inspect #projects →', sectionId: '#projects' },
    };
  }

  if (lower === 'ls projects' || lower === 'ls' || lower === 'projects') {
    return {
      command: trimmed,
      lines: projects.map((p) => ({
        text: `[${p.category.padEnd(9)}] ${p.title}`,
        tone: p.category === 'devops' ? 'accent' : 'default',
      })),
      action: { label: 'View All Projects →', sectionId: '#projects' },
    };
  }

  if (lower === 'cat skills.yaml' || lower === 'skills') {
    return {
      command: trimmed,
      lines: profileSkillCategoriesClean.map((cat) => ({
        text: `${cat.title}: [${cat.skills.slice(0, 5).map((s) => s.name).join(', ')}${cat.skills.length > 5 ? ', ...' : ''}]`,
        tone: 'default',
      })),
      action: { label: 'Explore #skills →', sectionId: '#skills' },
    };
  }

  if (lower === 'cat exp.log' || lower === 'exp' || lower === 'experience') {
    const exp = experiences[0];
    return {
      command: trimmed,
      lines: [
        { text: `[${exp.duration}] ${exp.role} @ ${exp.company} (${exp.location})`, tone: 'accent' },
        ...exp.highlights.map((h) => ({ text: `  ✓ ${h}`, tone: 'success' as const })),
      ],
      action: { label: 'Go to #experience →', sectionId: '#experience' },
    };
  }

  if (lower === 'cat edu.json' || lower === 'edu' || lower === 'education') {
    return {
      command: trimmed,
      lines: profileEducation.map((ed) => ({
        text: `${ed.degree} | ${ed.institution} | ${ed.duration} | ${ed.grade ?? ''}`,
      })),
      action: { label: 'Go to #education →', sectionId: '#education' },
    };
  }

  if (lower === 'certs' || lower === 'certificates') {
    return {
      command: trimmed,
      lines: profileCertificates.map((c) => ({
        text: `${c.documentUrl ? '[PDF]' : '[WEB]'} ${c.title} — ${c.issuer} (${c.date})`,
        tone: c.documentUrl ? 'success' : 'default',
      })),
      action: { label: 'View #certificates →', sectionId: '#certificates' },
    };
  }

  if (lower === 'contact') {
    const gh = socialLinks.find((s) => s.platform === 'GitHub')?.url ?? '';
    const li = socialLinks.find((s) => s.platform === 'LinkedIn')?.url ?? '';
    return {
      command: trimmed,
      lines: [
        { text: `email    : ${personalInfo.email}`, tone: 'accent' },
        { text: `phone    : ${personalInfo.phone}` },
        { text: `github   : ${gh}` },
        { text: `linkedin : ${li}` },
      ],
      action: { label: 'Open #contact →', sectionId: '#contact' },
    };
  }

  if (lower.startsWith('goto ')) {
    const target = lower.replace('goto ', '').replace('#', '').trim();
    const valid = new Set(['home', 'about', 'experience', 'skills', 'projects', 'education', 'certificates', 'contact']);
    if (valid.has(target)) {
      scrollToSection(`#${target}`);
      return {
        command: trimmed,
        lines: [{ text: `Scrolling viewport to #${target}...`, tone: 'success' }],
      };
    }
  }

  return {
    command: trimmed,
    lines: [
      { text: `bash: ${trimmed}: command not found`, tone: 'warn' },
      { text: `Type "help" or click a preset command above.`, tone: 'muted' },
    ],
  };
}

const initialEntries: TerminalEntry[] = [
  { id: 1, ...evaluateCommand('whoami') as Omit<TerminalEntry, 'id'> },
  { id: 2, ...evaluateCommand('kubectl get pods') as Omit<TerminalEntry, 'id'> },
];

export default function InteractiveTerminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>(initialEntries);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['whoami', 'kubectl get pods']);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(3);

  useEffect(() => {
    const el = outputRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const result = evaluateCommand(trimmed);
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    if (result === 'CLEAR') {
      setEntries([]);
      return;
    }

    const id = nextIdRef.current++;
    setEntries((prev) => [...prev, { id, ...result }]);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex === -1) return;
      if (historyIndex >= history.length - 1) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }
  };

  const toneClass = (tone?: string) => {
    switch (tone) {
      case 'accent':
        return 'text-sky-400';
      case 'success':
        return 'text-emerald-400';
      case 'warn':
        return 'text-rose-400';
      case 'muted':
        return 'text-slate-400';
      default:
        return 'text-slate-200';
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="relative flex flex-col overflow-hidden rounded-3xl border border-slate-700/70 bg-[#070b14] text-slate-100 shadow-[0_25px_70px_-15px_rgba(6,182,212,0.22)]"
    >
      {/* Top Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-slate-900/90 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
            <FaTerminal className="text-cyan-400" />
            aniket@aws-ap-south-1:~/infra
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          SHELL READY
        </span>
      </div>

      {/* Preset Command Chips */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex flex-wrap items-center gap-1.5 border-b border-white/8 bg-slate-900/50 px-4 py-2.5"
      >
        <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">
          Quick run:
        </span>
        {PRESET_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="cursor-pointer rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/15"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output Buffer */}
      <div
        ref={outputRef}
        className="h-72 space-y-4 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:h-80"
      >
        {entries.length === 0 && (
          <div className="text-slate-500">
            Terminal cleared. Type <span className="text-cyan-400">help</span> or click a preset command above.
          </div>
        )}

        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="font-bold text-emerald-400">➜</span>
              <span className="text-cyan-400">~/infra</span>
              <span className="text-slate-100">{entry.command}</span>
            </div>

            <div className="space-y-0.5 pl-4">
              {entry.lines.map((line, i) => (
                <div key={i} className={`whitespace-pre-wrap break-words ${toneClass(line.tone)}`}>
                  {line.text}
                </div>
              ))}
              {entry.action && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    scrollToSection(entry.action!.sectionId);
                  }}
                  className="mt-1.5 inline-block cursor-pointer rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/20"
                >
                  {entry.action.label}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Input Prompt */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-white/10 bg-slate-950/90 px-4 py-3 font-mono text-xs"
      >
        <span className="font-bold text-emerald-400">➜</span>
        <span className="text-cyan-400">~/infra</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type 'help', 'skills', 'projects', or 'clear'..."
          aria-label="Interactive DevOps terminal command input"
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
      </form>
    </div>
  );
}
