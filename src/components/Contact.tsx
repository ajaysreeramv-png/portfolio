import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { SITE_CONFIG, buildGmailComposeLink } from '../data/profile';
import { Magnetic } from './MagneticButton';
import { SectionHeader } from './SectionHeader';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [copied, setCopied] = useState(false);
  const [launched, setLaunched] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.open(buildGmailComposeLink(), '_blank', 'noopener,noreferrer');
    }
  };

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a short message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = form.subject.trim();
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      ``,
      form.message.trim(),
    ].join('\n');

    window.open(buildGmailComposeLink(subject, body), '_blank', 'noopener,noreferrer');
    setLaunched(true);
    window.setTimeout(() => setLaunched(false), 5000);
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's"
          accentWord="Connect"
          description="Open to conversations with recruiters, developers, mentors, and collaborators. Reach out directly by email or connect on LinkedIn and GitHub."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left direct contact column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Email Primary Card */}
            <div className="glass-panel shimmer-border rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/15 text-blue-300">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    Email
                  </p>
                  <a
                    href={buildGmailComposeLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block truncate text-sm font-semibold text-white transition hover:text-blue-300 sm:text-base"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Magnetic className="flex-1 sm:flex-none">
                  <a
                    href={buildGmailComposeLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_28px_-8px_rgba(59,130,246,0.6)] transition hover:brightness-110"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Send Me an Email</span>
                  </a>
                </Magnetic>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-blue-400/40 hover:bg-white/[0.08]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={SITE_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Ajay Sreeram V. on LinkedIn"
              className="glass-panel glass-panel-hover group flex items-center justify-between rounded-2xl p-5 hover:border-[#0A66C2]/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0A66C2]/30 bg-[#0A66C2]/15 text-[#60A5FA] transition group-hover:bg-[#0A66C2]/25">
                  <LinkedInIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-white">LinkedIn</p>
                  <p className="text-xs text-slate-400">linkedin.com/in/ajay-sreeram-a094a9363</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-300" />
            </a>

            {/* GitHub Card */}
            <a
              href={SITE_CONFIG.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Ajay Sreeram V. on GitHub"
              className="glass-panel glass-panel-hover group flex items-center justify-between rounded-2xl p-5 hover:border-white/30"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-100 transition group-hover:bg-white/[0.12]">
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-white">GitHub</p>
                  <p className="text-xs text-slate-400">github.com/ajaysreeramv-png</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
          </motion.div>

          {/* Right Contact Form (prefills Gmail compose, zero fake backend) */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="w-full rounded-xl border border-white/[0.1] bg-[#060912]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="w-full rounded-xl border border-white/[0.1] bg-[#060912]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                placeholder="Opportunity, collaboration, or question"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className="w-full rounded-xl border border-white/[0.1] bg-[#060912]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {errors.subject && (
                <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Write your message here..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#060912]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                Opens Gmail compose with this message prefilled.
              </p>

              <Magnetic>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(59,130,246,0.55)] transition hover:brightness-110 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </Magnetic>
            </div>

            {launched && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300"
              >
                <Check className="h-4 w-4 shrink-0" />
                <span>
                  Gmail compose has been opened with your draft. You can also email{' '}
                  <a
                    href={buildGmailComposeLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    {SITE_CONFIG.email}
                  </a>{' '}
                  directly.
                </span>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};
