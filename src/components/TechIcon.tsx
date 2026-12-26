import {
  Box,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  KeyRound,
  Layers,
  Radio,
  RefreshCw,
  Send,
  Server,
  Sparkles,
  Table2,
  Terminal,
  UploadCloud,
  Workflow,
  Wrench,
} from 'lucide-react';
import type { TechId } from '../data/portfolio';

interface TechIconProps {
  id: TechId;
  className?: string;
}

export function TechIcon({ id, className = 'h-4 w-4' }: TechIconProps) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#38bdf8" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#38bdf8" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#38bdf8" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#38bdf8" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 16V8.2L17 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.2V13.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178c6" />
          <text x="12.2" y="16.4" textAnchor="middle" fill="#ffffff" fontSize="10.2" fontWeight="800" fontFamily="system-ui, sans-serif">
            TS
          </text>
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#facc15" />
          <text x="13" y="16.8" textAnchor="middle" fill="#111827" fontSize="10.2" fontWeight="800" fontFamily="system-ui, sans-serif">
            JS
          </text>
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5V6.5H12.2V7.2H7.2C7.2 7.2 4.5 6.9 4.5 10.6C4.5 14.3 6.8 14.1 6.8 14.1H8.4V12.2C8.4 12.2 8.3 9.9 10.7 9.9H14.1C14.1 9.9 16.2 9.9 16.2 7.8V4.9C16.2 4.9 16.5 3 11.9 3Z"
            fill="#38bdf8"
          />
          <circle cx="10.3" cy="5" r="0.8" fill="#0b1120" />
          <path
            d="M12.1 21C15.5 21 15.2 19.5 15.2 19.5V17.5H11.8V16.8H16.8C16.8 16.8 19.5 17.1 19.5 13.4C19.5 9.7 17.2 9.9 17.2 9.9H15.6V11.8C15.6 11.8 15.7 14.1 13.3 14.1H9.9C9.9 14.1 7.8 14.1 7.8 16.2V19.1C7.8 19.1 7.5 21 12.1 21Z"
            fill="#facc15"
          />
          <circle cx="13.7" cy="19" r="0.8" fill="#0b1120" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5L20 7.2V16.8L12 21.5L4 16.8V7.2L12 2.5Z" fill="#22c55e" fillOpacity="0.18" stroke="#22c55e" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9 14.5V9.5L15 14.5V9.5" stroke="#22c55e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7" ry="2.8" stroke="#60a5fa" strokeWidth="1.6" fill="#3b82f6" fillOpacity="0.16" />
          <path d="M5 6.2V12C5 13.6 8.1 14.8 12 14.8C15.9 14.8 19 13.6 19 12V6.2" stroke="#60a5fa" strokeWidth="1.6" />
          <path d="M5 12V17.6C5 19.2 8.1 20.4 12 20.4C15.9 20.4 19 19.2 19 17.6V12" stroke="#60a5fa" strokeWidth="1.6" />
        </svg>
      );

    case 'views':
      return <Table2 className={`${className} text-sky-400`} aria-hidden="true" />;

    case 'prisma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M11.6 3L4.5 16.4L10.3 21L19.5 18.2L11.6 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11.6 3L10.3 21" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.7" />
        </svg>
      );

    case 'claude':
      return <Sparkles className={`${className} text-amber-400`} aria-hidden="true" />;

    case 'socketio':
      return <Radio className={`${className} text-emerald-400`} aria-hidden="true" />;

    case 'rabbitmq':
      return <Workflow className={`${className} text-orange-400`} aria-hidden="true" />;

    case 'grpc':
      return <Cpu className={`${className} text-cyan-400`} aria-hidden="true" />;

    case 'docker':
      return <Box className={`${className} text-sky-400`} aria-hidden="true" />;

    case 'express':
      return <Server className={`${className} text-sky-400`} aria-hidden="true" />;

    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6C9.33 6 7.67 7.33 7 10C8 8.67 9.17 8.17 10.5 8.5C11.26 8.69 11.81 9.24 12.41 9.85C13.39 10.85 14.53 12 17 12C19.67 12 21.33 10.67 22 8C21 9.33 19.83 9.83 18.5 9.5C17.74 9.31 17.19 8.76 16.59 8.15C15.61 7.15 14.47 6 12 6ZM7 12C4.33 12 2.67 13.33 2 16C3 14.67 4.17 14.17 5.5 14.5C6.26 14.69 6.81 15.24 7.41 15.85C8.39 16.85 9.53 18 12 18C14.67 18 16.33 16.67 17 14C16 15.33 14.83 15.83 13.5 15.5C12.74 15.31 12.19 14.76 11.59 14.15C10.61 13.15 9.47 12 7 12Z"
            fill="#38bdf8"
          />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5C12 2.5 7.5 7.5 7.5 12.5C7.5 16.2 9.7 18.8 12 20.5C14.3 18.8 16.5 16.2 16.5 12.5C16.5 7.5 12 2.5 12 2.5Z" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 8V22" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'mysql':
    case 'sql':
      return <Database className={`${className} text-cyan-400`} aria-hidden="true" />;

    case 'redux':
      return <Layers className={`${className} text-violet-400`} aria-hidden="true" />;

    case 'rtk':
      return <RefreshCw className={`${className} text-violet-400`} aria-hidden="true" />;

    case 'shadcn':
      return <Braces className={`${className} text-slate-400`} aria-hidden="true" />;

    case 'springboot':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#22c55e" fillOpacity="0.16" stroke="#22c55e" strokeWidth="1.6" />
          <path d="M12 6.8V12.2" stroke="#22c55e" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M8.4 9.5C7.1 11.4 7.5 14.1 9.3 15.6C11.1 17 13.7 16.9 15.4 15.3C17 13.7 17.2 11.2 15.7 9.5" stroke="#22c55e" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'jwt':
      return <KeyRound className={`${className} text-amber-400`} aria-hidden="true" />;

    case 'rest':
      return <Globe className={`${className} text-sky-400`} aria-hidden="true" />;

    case 'java':
      return <FileCode2 className={`${className} text-orange-400`} aria-hidden="true" />;

    case 'html':
      return <Code2 className={`${className} text-orange-400`} aria-hidden="true" />;

    case 'css':
      return <Code2 className={`${className} text-blue-400`} aria-hidden="true" />;

    case 'git':
      return <GitBranch className={`${className} text-orange-400`} aria-hidden="true" />;

    case 'github':
      return <Github className={className} aria-hidden="true" />;

    case 'postman':
      return <Send className={`${className} text-orange-400`} aria-hidden="true" />;

    case 'vscode':
      return <Code2 className={`${className} text-sky-400`} aria-hidden="true" />;

    case 'intellij':
      return <Terminal className={`${className} text-pink-400`} aria-hidden="true" />;

    case 'ftp':
      return <UploadCloud className={`${className} text-cyan-400`} aria-hidden="true" />;

    case 'hostinger':
      return <Server className={`${className} text-violet-400`} aria-hidden="true" />;

    default:
      return <Wrench className={className} aria-hidden="true" />;
  }
}
