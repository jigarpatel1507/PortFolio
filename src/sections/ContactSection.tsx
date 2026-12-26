import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  Eye,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';
import { SpotlightCard } from '../components/SpotlightCard';

interface ContactSectionProps {
  onOpenResume: () => void;
  onCopyEmail: () => void;
  onNotify: (text: string, tone?: 'success' | 'info') => void;
}

export function ContactSection({ onOpenResume, onCopyEmail, onNotify }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');
  const [showPhone, setShowPhone] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = () => {
    onCopyEmail();
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 1800);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Silent spam bot filter

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorText('Please complete your name, email, and message.');
      return;
    }

    setStatus('submitting');
    setErrorText('');

    try {
      const response = await fetch(SITE_CONFIG.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || 'Full Stack Developer Inquiry',
          message: message.trim(),
        }),
      });

      if (response.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        onNotify('Message sent! I will reply soon.', 'success');
      } else {
        setStatus('error');
        setErrorText('Could not send right now. Please email me directly instead.');
      }
    } catch {
      setStatus('error');
      setErrorText('Network error. Please email me directly at ' + SITE_CONFIG.email);
    }
  };

  return (
    <section id="contact" className="section-shell">
      <div className="container-wide">
        {/* Recruiter CTA Banner (theme-safe contrast in both Dark & Light modes!) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="surface-card relative mb-16 overflow-hidden rounded-3xl border-[var(--border-strong)] p-8 text-center sm:p-12"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-blue-500 to-emerald-400"
          />
          <span className="mono-label">Let's Collaborate</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Hiring a Full Stack Developer?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Looking for someone who can build clean user interfaces, reliable backend APIs, and accurate databases — and collaborate smoothly with your team? Let’s talk.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-slate-950 shadow-glow transition hover:bg-[var(--accent-hover)]"
            >
              <FileText className="h-4 w-4" />
              View / Download Resume
            </button>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-bold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-bold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </motion.div>

        {/* Contact Grid */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mono-label">Direct Contact</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Reach out about full-stack opportunities, freelance architecture, or just to say hello.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact Info */}
          <SpotlightCard
            className="p-6 sm:p-8 lg:col-span-5"
            contentClassName="flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              {/* Email */}
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] text-[var(--accent)]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Email Address
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="truncate text-sm font-bold text-[var(--text-primary)] transition hover:text-[var(--accent)]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="focus-ring inline-flex items-center gap-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
                    >
                      {emailCopied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                      {emailCopied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Phone (click-to-reveal to avoid scraper spam) */}
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] text-[var(--accent)]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Phone / WhatsApp
                  </p>
                  {showPhone ? (
                    <a
                      href={`tel:${SITE_CONFIG.phoneHref}`}
                      className="mt-1 block text-sm font-bold text-[var(--text-primary)] transition hover:text-[var(--accent)]"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowPhone(true)}
                      className="focus-ring mt-1 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)] transition hover:border-[var(--border-strong)]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Click to reveal number
                    </button>
                  )}
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] text-[var(--accent)]">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    LinkedIn
                  </p>
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm font-bold text-[var(--text-primary)] transition hover:text-[var(--accent)]"
                  >
                    in/patel-jigar-a98809222
                  </a>
                </div>
              </div>

              {/* GitHub Accounts */}
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] text-[var(--accent)]">
                  <Github className="h-5 w-5" />
                </span>
                <div className="space-y-1">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    GitHub Profiles
                  </p>
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-bold text-[var(--text-primary)] transition hover:text-[var(--accent)]"
                  >
                    github.com/{SITE_CONFIG.githubUsername}
                  </a>
                  <a
                    href={SITE_CONFIG.secondaryGithubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-bold text-[var(--text-primary)] transition hover:text-[var(--accent)]"
                  >
                    github.com/{SITE_CONFIG.secondaryGithubUsername}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
              <p className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--accent-emerald)]">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                {SITE_CONFIG.availability}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Typically responds within 24 hours · {SITE_CONFIG.location}
              </p>
            </div>
          </SpotlightCard>

          {/* AJAX Contact Form */}
          <SpotlightCard className="p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Hidden spam honeypot */}
              <input
                type="text"
                name="_gotcha"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="focus-ring w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. sarah@company.com"
                    className="focus-ring w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Full Stack Developer Role"
                  className="focus-ring w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, team, or project..."
                  className="focus-ring w-full resize-y rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-slate-950 shadow-glow transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>

              {status === 'success' && (
                <p
                  role="status"
                  className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-400"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Message sent successfully! Thanks for reaching out.
                </p>
              )}

              {status === 'error' && (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-center text-xs font-semibold text-rose-400"
                >
                  {errorText}
                </p>
              )}
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
