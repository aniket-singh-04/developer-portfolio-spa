import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { FaCheck, FaCopy, FaTerminal, FaTrashAlt } from 'react-icons/fa';
import { experiences } from '../../data/experience';
import { personalInfo, socialLinks } from '../../data/personal';
import { profileCertificates, profileEducation } from '../../data/profileEducation';
import { profileSkillCategoriesClean } from '../../data/profileSkills';
import { projects } from '../../data/projects';
import { getSafeTelUrl, getSafeUrl } from '../../utils/safeUrl';

interface TerminalLine {
  text: string;
  tone?: 'muted' | 'accent' | 'success' | 'warn' | 'default';
  href?: string;
}

interface PromptSnapshot {
  ps1: string;
  cwd: string;
}

interface TerminalEntry {
  id: number;
  command: string;
  prompt: PromptSnapshot;
  lines: TerminalLine[];
  action?: { label: string; sectionId: string };
}

type Ps1PresetKey = 'cloud' | 'minimal' | 'devops' | 'classic';

const PS1_PRESETS: Record<Ps1PresetKey, string> = {
  cloud: '\\u@\\h:\\w (k3s:prod)\\$',
  minimal: '➜ \\w',
  devops: '[k3s-prod] \\u:\\w\\$',
  classic: '\\u@\\h:\\w\\$',
};

const PRESET_ORDER: Ps1PresetKey[] = ['cloud', 'minimal', 'devops', 'classic'];

const VIRTUAL_DIRS = new Set([
  '~/infra',
  '~/infra/projects',
  '~/infra/skills',
  '~/infra/experience',
  '~/infra/education',
  '~/infra/certs',
]);

const PRESET_COMMANDS = [
  'whoami',
  'kubectl get pods',
  'ls projects',
  'cat skills.yaml',
  'cat exp.log',
  'echo $PS1',
  'help',
];

const AUTOCOMPLETE_COMMANDS = [
  'whoami',
  'kubectl get pods',
  'ls projects',
  'cat skills.yaml',
  'cat exp.log',
  'cat edu.json',
  'certs',
  'contact',
  'uptime',
  'pwd',
  'cd projects',
  'cd skills',
  'cd experience',
  'cd ..',
  'echo $PS1',
  'ps1 cloud',
  'ps1 minimal',
  'ps1 devops',
  'ps1 classic',
  'export PS1="\\u@\\h:\\w\\$"',
  'goto about',
  'goto experience',
  'goto skills',
  'goto projects',
  'goto education',
  'goto certificates',
  'goto contact',
  'clear',
  'help',
];

const SHELL_USER = 'aniket';
const SHELL_HOST = 'aws-ap-south-1';

function formatPs1Tokens(ps1: string, cwd: string): string {
  return ps1
    .replace(/\\u/g, SHELL_USER)
    .replace(/\\h/g, SHELL_HOST)
    .replace(/\\w/g, cwd)
    .replace(/\\\$/g, '$');
}

function TerminalPrompt({ ps1, cwd }: PromptSnapshot) {
  const rendered = useMemo(() => formatPs1Tokens(ps1, cwd), [ps1, cwd]);

  // Colorize standard structured tokens cleanly while supporting any custom PS1 string
  if (ps1 === PS1_PRESETS.cloud) {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 select-none">
        <span className="font-semibold text-emerald-400">
          {SHELL_USER}@{SHELL_HOST}
        </span>
        <span className="text-slate-500">:</span>
        <span className="font-semibold text-cyan-400">{cwd}</span>
        <span className="text-sky-400/90">(k3s:prod)</span>
        <span className="text-slate-300">$</span>
      </span>
    );
  }

  if (ps1 === PS1_PRESETS.minimal) {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 select-none">
        <span className="font-bold text-emerald-400">➜</span>
        <span className="font-semibold text-cyan-400">{cwd}</span>
      </span>
    );
  }

  if (ps1 === PS1_PRESETS.devops) {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 select-none">
        <span className="text-amber-400">[k3s-prod]</span>
        <span className="font-semibold text-emerald-400">{SHELL_USER}</span>
        <span className="text-slate-500">:</span>
        <span className="font-semibold text-cyan-400">{cwd}</span>
        <span className="text-slate-300">$</span>
      </span>
    );
  }

  return (
    <span className="shrink-0 font-semibold text-cyan-400 select-none">
      {rendered}
    </span>
  );
}

const MAX_TERMINAL_ENTRIES = 40;
const MAX_HISTORY_ITEMS = 40;
const MAX_COMMAND_LENGTH = 120;
const VALID_SECTION_IDS = new Set([
  '#home',
  '#about',
  '#experience',
  '#skills',
  '#projects',
  '#education',
  '#certificates',
  '#contact',
]);

function sanitizeTerminalInput(raw: string): string {
  let out = '';
  for (let i = 0; i < raw.length && out.length < MAX_COMMAND_LENGTH; i += 1) {
    const code = raw.charCodeAt(i);
    if (code >= 0x20 && code !== 0x7f) {
      out += raw[i];
    }
  }
  return out.trim();
}

function scrollToSection(sectionId: string) {
  if (!VALID_SECTION_IDS.has(sectionId)) return;
  document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' });
}

interface CommandContext {
  ps1: string;
  cwd: string;
  setPs1: (next: string) => void;
  setCwd: (next: string) => void;
}

function evaluateCommand(
  rawInput: string,
  ctx: CommandContext
): Omit<TerminalEntry, 'id'> | 'CLEAR' {
  const trimmed = rawInput.trim();
  const lower = trimmed.toLowerCase();

  if (lower === 'clear' || lower === 'cls') {
    return 'CLEAR';
  }

  if (lower === 'help' || lower === '?') {
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: [
        { text: 'Cloud Shell Commands (Tab to autocomplete, ↑/↓ for history):', tone: 'accent' },
        { text: '  whoami            — Profile, degree & role target' },
        { text: '  kubectl get pods  — Core platforms & deployed services' },
        { text: '  ls [dir]          — List projects or workspace directories' },
        { text: '  cd <dir> / pwd    — Navigate virtual directories (updates PS1 \\w)' },
        { text: '  echo $PS1         — Inspect current PS1 prompt variable' },
        { text: '  ps1 <preset>      — Switch PS1 (cloud | minimal | devops | classic)' },
        { text: '  export PS1="..."  — Set custom PS1 using \\u \\h \\w \\$ tokens' },
        { text: '  cat skills.yaml   — Inspect cloud, DevOps & full-stack stack' },
        { text: '  cat exp.log       — Read AWS internship experience' },
        { text: '  cat edu.json      — View academic history & CGPA' },
        { text: '  certs / contact   — Credentials or contact links' },
        { text: '  goto <section>    — Scroll to about|experience|skills|projects|contact' },
        { text: '  clear             — Reset terminal buffer', tone: 'muted' },
      ],
    };
  }

  if (lower === 'echo $ps1' || lower === 'ps1') {
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: [
        { text: `PS1="${ctx.ps1}"`, tone: 'accent' },
        { text: `rendered : ${formatPs1Tokens(ctx.ps1, ctx.cwd)}`, tone: 'success' },
        { text: `tokens   : \\u=${SHELL_USER}  \\h=${SHELL_HOST}  \\w=${ctx.cwd}  \\$=$`, tone: 'muted' },
        { text: `presets  : ps1 cloud | ps1 minimal | ps1 devops | ps1 classic`, tone: 'muted' },
      ],
    };
  }

  if (lower.startsWith('ps1 ')) {
    const preset = lower.slice(4).trim() as Ps1PresetKey;
    if (preset in PS1_PRESETS) {
      const nextPs1 = PS1_PRESETS[preset];
      ctx.setPs1(nextPs1);
      return {
        command: trimmed,
        prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
        lines: [
          { text: `PS1 updated to "${preset}" preset: ${nextPs1}`, tone: 'success' },
        ],
      };
    }
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: [
        { text: `Unknown PS1 preset "${preset}". Choose: cloud, minimal, devops, classic`, tone: 'warn' },
      ],
    };
  }

  if (trimmed.startsWith('export PS1=') || trimmed.startsWith('PS1=')) {
    const rawValue = trimmed.replace(/^export\s+/, '').slice(4).trim();
    const unquoted = rawValue.replace(/^["']|["']$/g, '').slice(0, 48);
    if (!unquoted) {
      return {
        command: trimmed,
        prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
        lines: [{ text: 'PS1 cannot be empty. Example: export PS1="\\u@\\h:\\w\\$"', tone: 'warn' }],
      };
    }
    ctx.setPs1(unquoted);
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: [{ text: `Exported PS1="${unquoted}"`, tone: 'success' }],
    };
  }

  if (lower === 'pwd') {
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: [{ text: ctx.cwd.replace('~', '/home/aniket'), tone: 'accent' }],
    };
  }

  if (lower === 'cd' || lower === 'cd ~' || lower === 'cd ~/infra') {
    ctx.setCwd('~/infra');
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: [{ text: 'cwd -> ~/infra', tone: 'muted' }],
    };
  }

  if (lower.startsWith('cd ')) {
    const arg = trimmed.slice(3).trim().replace(/\/+$/, '');
    let target = ctx.cwd;
    if (arg === '..') {
      target = '~/infra';
    } else if (arg.startsWith('~/')) {
      target = arg;
    } else {
      target = `~/infra/${arg.replace(/^\.\//, '')}`;
    }

    if (VIRTUAL_DIRS.has(target)) {
      ctx.setCwd(target);
      return {
        command: trimmed,
        prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
        lines: [{ text: `cwd -> ${target}`, tone: 'success' }],
      };
    }

    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: [
        { text: `bash: cd: ${arg}: No such directory`, tone: 'warn' },
        { text: 'Available: projects, skills, experience, education, certs', tone: 'muted' },
      ],
    };
  }

  if (lower === 'uptime' || lower === 'uname -a') {
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: [
        { text: `host     : ${SHELL_HOST} (Bhopal, India)`, tone: 'accent' },
        { text: 'runtime  : K3s • Terraform • Docker • Node.js 24 • React 19' },
        { text: `status   : ${personalInfo.availability}`, tone: 'success' },
      ],
    };
  }

  if (lower === 'whoami') {
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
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
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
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

  if (lower === 'ls' && ctx.cwd === '~/infra') {
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: [
        { text: 'projects/   skills.yaml   exp.log   edu.json   certs/', tone: 'accent' },
        { text: 'Tip: run "ls projects" or "cd projects"', tone: 'muted' },
      ],
    };
  }

  if (
    lower === 'ls projects' ||
    lower === 'projects' ||
    (lower === 'ls' && ctx.cwd === '~/infra/projects')
  ) {
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: projects.map((p) => ({
        text: `[${p.category.padEnd(9)}] ${p.title}`,
        tone: p.category === 'devops' ? 'accent' : 'default',
        href: getSafeUrl(p.githubLink),
      })),
      action: { label: 'View All Projects →', sectionId: '#projects' },
    };
  }

  if (
    lower === 'cat skills.yaml' ||
    lower === 'skills' ||
    (lower === 'ls' && ctx.cwd === '~/infra/skills')
  ) {
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: profileSkillCategoriesClean.map((cat) => ({
        text: `${cat.title} (${cat.skills.length}): ${cat.skills.slice(0, 5).map((s) => s.name).join(', ')}${cat.skills.length > 5 ? ', ...' : ''}`,
        tone: 'default',
      })),
      action: { label: 'Explore #skills →', sectionId: '#skills' },
    };
  }

  if (
    lower === 'cat exp.log' ||
    lower === 'exp' ||
    lower === 'experience' ||
    (lower === 'ls' && ctx.cwd === '~/infra/experience')
  ) {
    const exp = experiences[0];
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: [
        { text: `[${exp.duration}] ${exp.role} @ ${exp.company} (${exp.location})`, tone: 'accent' },
        ...exp.highlights.map((h) => ({ text: `  ✓ ${h}`, tone: 'success' as const })),
      ],
      action: { label: 'Go to #experience →', sectionId: '#experience' },
    };
  }

  if (
    lower === 'cat edu.json' ||
    lower === 'edu' ||
    lower === 'education' ||
    (lower === 'ls' && ctx.cwd === '~/infra/education')
  ) {
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: profileEducation.map((ed) => ({
        text: `${ed.degree} | ${ed.institution} | ${ed.duration} | ${ed.grade ?? ''}`,
      })),
      action: { label: 'Go to #education →', sectionId: '#education' },
    };
  }

  if (
    lower === 'certs' ||
    lower === 'certificates' ||
    (lower === 'ls' && ctx.cwd === '~/infra/certs')
  ) {
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: profileCertificates.map((c) => ({
        text: `${c.documentUrl ? '[PDF]' : '[WEB]'} ${c.title} — ${c.issuer} (${c.date})`,
        tone: c.documentUrl ? 'success' : 'default',
      })),
      action: { label: 'View #certificates →', sectionId: '#certificates' },
    };
  }

  if (lower === 'contact') {
    const gh = getSafeUrl(socialLinks.find((s) => s.platform === 'GitHub')?.url);
    const li = getSafeUrl(socialLinks.find((s) => s.platform === 'LinkedIn')?.url);
    const mailHref = getSafeUrl(`mailto:${personalInfo.email}`);
    const telHref = getSafeTelUrl(personalInfo.phone);
    return {
      command: trimmed,
      prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
      lines: [
        { text: `email    : ${personalInfo.email}`, tone: 'accent', href: mailHref },
        { text: `phone    : ${personalInfo.phone}`, href: telHref },
        { text: `github   : ${gh ?? ''}`, href: gh },
        { text: `linkedin : ${li ?? ''}`, href: li },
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
        prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
        lines: [{ text: `Scrolling viewport to #${target}...`, tone: 'success' }],
      };
    }
  }

  return {
    command: trimmed,
    prompt: { ps1: ctx.ps1, cwd: ctx.cwd },
    lines: [
      { text: `bash: ${trimmed}: command not found`, tone: 'warn' },
      { text: `Type "help" or press Tab to autocomplete a command.`, tone: 'muted' },
    ],
  };
}

const DEFAULT_PS1 = PS1_PRESETS.cloud;
const DEFAULT_CWD = '~/infra';

function buildInitialEntries(): TerminalEntry[] {
  const noopCtx: CommandContext = {
    ps1: DEFAULT_PS1,
    cwd: DEFAULT_CWD,
    setPs1: () => {},
    setCwd: () => {},
  };
  return [
    { id: 1, ...(evaluateCommand('whoami', noopCtx) as Omit<TerminalEntry, 'id'>) },
    { id: 2, ...(evaluateCommand('kubectl get pods', noopCtx) as Omit<TerminalEntry, 'id'>) },
  ];
}

export default function InteractiveTerminal() {
  const [ps1, setPs1] = useState<string>(DEFAULT_PS1);
  const [cwd, setCwd] = useState<string>(DEFAULT_CWD);
  const [entries, setEntries] = useState<TerminalEntry[]>(buildInitialEntries);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['whoami', 'kubectl get pods']);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [copiedLog, setCopiedLog] = useState(false);

  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(3);
  const hasInteractedRef = useRef(false);

  const activePresetName = useMemo(() => {
    const found = PRESET_ORDER.find((key) => PS1_PRESETS[key] === ps1);
    return found ?? 'custom';
  }, [ps1]);

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const el = outputRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

  useEffect(() => {
    const handleFocusTerminal = () => {
      inputRef.current?.focus({ preventScroll: true });
    };

    const handleGlobalShortcut = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
        inputRef.current?.focus({ preventScroll: true });
      }
    };

    window.addEventListener('focus-terminal', handleFocusTerminal);
    window.addEventListener('keydown', handleGlobalShortcut);
    return () => {
      window.removeEventListener('focus-terminal', handleFocusTerminal);
      window.removeEventListener('keydown', handleGlobalShortcut);
    };
  }, []);

  const runCommand = useCallback(
    (cmd: string) => {
      const trimmed = sanitizeTerminalInput(cmd);
      if (!trimmed) return;

      hasInteractedRef.current = true;
      const result = evaluateCommand(trimmed, { ps1, cwd, setPs1, setCwd });
      setHistory((prev) => [...prev, trimmed].slice(-MAX_HISTORY_ITEMS));
      setHistoryIndex(-1);

      if (result === 'CLEAR') {
        setEntries([]);
        return;
      }

      const id = nextIdRef.current++;
      setEntries((prev) => [...prev, { id, ...result }].slice(-MAX_TERMINAL_ENTRIES));
    },
    [cwd, ps1]
  );

  const cyclePs1Preset = () => {
    const currentIdx = PRESET_ORDER.findIndex((key) => PS1_PRESETS[key] === ps1);
    const nextKey = PRESET_ORDER[(currentIdx + 1) % PRESET_ORDER.length];
    setPs1(PS1_PRESETS[nextKey]);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      const query = input.trim().toLowerCase();
      if (!query) return;
      const match = AUTOCOMPLETE_COMMANDS.find((cmd) => cmd.startsWith(query));
      if (match) {
        setInput(match);
      }
      return;
    }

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

  const handleCopyBuffer = async () => {
    const text = entries
      .map(
        (e) =>
          `${formatPs1Tokens(e.prompt.ps1, e.prompt.cwd)} ${e.command}\n${e.lines
            .map((l) => l.text)
            .join('\n')}`
      )
      .join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLog(true);
      window.setTimeout(() => setCopiedLog(false), 1600);
    } catch {
      // Clipboard unavailable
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
      className="relative flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-700/70 bg-[#070b14] text-slate-100 shadow-[0_25px_70px_-15px_rgba(6,182,212,0.24)] sm:rounded-3xl"
    >
      {/* Top Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-slate-900/90 px-3.5 py-2.5 sm:px-4 sm:py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />
          <span className="ml-1 inline-flex min-w-0 items-center gap-1.5 truncate font-mono text-[10px] text-slate-400 sm:ml-2 sm:text-[11px]">
            <FaTerminal className="shrink-0 text-cyan-400" />
            <span className="truncate">{SHELL_USER}@{SHELL_HOST}:{cwd}</span>
          </span>
        </div>

        <div
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1.5"
        >
          <button
            type="button"
            onClick={cyclePs1Preset}
            title="Cycle PS1 prompt theme"
            aria-label={`Cycle PS1 prompt theme (current: ${activePresetName})`}
            className="inline-flex h-6 cursor-pointer items-center gap-1 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 font-mono text-[10px] font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/20"
          >
            PS1:{activePresetName}
          </button>

          <button
            type="button"
            onClick={handleCopyBuffer}
            title="Copy terminal output"
            aria-label="Copy terminal output"
            className="inline-flex h-6 cursor-pointer items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 font-mono text-[10px] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            {copiedLog ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
            <span className="hidden sm:inline">{copiedLog ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={() => runCommand('clear')}
            title="Clear terminal"
            aria-label="Clear terminal"
            className="inline-flex h-6 cursor-pointer items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 font-mono text-[10px] text-slate-300 transition-colors hover:border-rose-400/50 hover:text-rose-300"
          >
            <FaTrashAlt className="text-[9px]" />
            <span className="hidden sm:inline">Clear</span>
          </button>
        </div>
      </div>

      {/* Preset Command Chips */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex flex-wrap items-center gap-1.5 border-b border-white/8 bg-slate-900/50 px-3.5 py-2 sm:px-4 sm:py-2.5"
      >
        <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">
          Run:
        </span>
        {PRESET_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="cursor-pointer rounded-lg border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] font-medium text-cyan-300 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/15 sm:px-2.5 sm:text-[11px]"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output Buffer */}
      <div
        ref={outputRef}
        className="h-64 space-y-4 overflow-x-auto overflow-y-auto px-3.5 py-3.5 font-mono text-[11px] leading-relaxed sm:h-80 sm:px-4 sm:py-4 sm:text-xs"
      >
        {entries.length === 0 && (
          <div className="text-slate-500">
            Terminal cleared. Type <span className="text-cyan-400">help</span> or click a preset command above.
          </div>
        )}

        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-slate-300">
              <TerminalPrompt ps1={entry.prompt.ps1} cwd={entry.prompt.cwd} />
              <span className="text-slate-100">{entry.command}</span>
            </div>

            <div className="space-y-0.5 pl-4">
              {entry.lines.map((line, i) =>
                line.href ? (
                  <a
                    key={i}
                    href={line.href}
                    target={line.href.startsWith('http') ? '_blank' : undefined}
                    rel={line.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    onClick={(e) => e.stopPropagation()}
                    className={`block whitespace-pre-wrap break-words underline decoration-white/20 underline-offset-2 transition-colors hover:text-cyan-300 ${toneClass(line.tone)}`}
                  >
                    {line.text} ↗
                  </a>
                ) : (
                  <div key={i} className={`whitespace-pre-wrap break-words ${toneClass(line.tone)}`}>
                    {line.text}
                  </div>
                )
              )}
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
        className="flex flex-col items-stretch gap-1.5 border-t border-white/10 bg-slate-950/90 px-3.5 py-3 font-mono text-[11px] sm:flex-row sm:items-center sm:gap-2 sm:px-4 sm:text-xs"
      >
        <div className="max-w-full overflow-x-auto">
          <TerminalPrompt ps1={ps1} cwd={cwd} />
        </div>
        <input
          ref={inputRef}
          type="text"
          maxLength={MAX_COMMAND_LENGTH}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="try 'echo $PS1', 'ps1 devops', 'cd projects', or 'help'..."
          aria-label="Interactive DevOps terminal command input"
          className="w-full min-w-0 flex-1 bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
      </form>
    </div>
  );
}
