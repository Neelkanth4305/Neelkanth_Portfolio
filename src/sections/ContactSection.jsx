import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  Github,
  Linkedin,
  MessageCircle,
  Twitter,
  Shield,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { portfolioConfig } from '../data/config';
import SectionHeader from '../components/SectionHeader';
import MagneticButton from '../components/MagneticButton';

const iconMap = {
  Github,
  Linkedin,
  Twitter,
  Shield,
  Mail,
  MessageCircle,
};

export default function ContactSection() {
  const { email, whatsappNumber, whatsappPrefill, name } = portfolioConfig.personal;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  /**
   * EmailJS-ready submission structure:
   * Replace the mailto fallback below with `emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY)`
   * when adding EmailJS credentials in production.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`
    );

    setTimeout(() => {
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 350);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappPrefill)}`;

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="06 // Transmission"
          title="Let's Build"
          highlight="Something Stellar"
          subtitle="Have an internship, full-stack project, or UI engineering collaboration in mind? Send a message or reach out directly."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Glass Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-slate-300/70 bg-white/60 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-slate-300/70 bg-white/60 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Project / Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={`Hi ${name}, I'd love to discuss...`}
                  className="w-full resize-none rounded-xl border border-slate-300/70 bg-white/60 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <MagneticButton
                  type="submit"
                  cursorLabel="Send"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status === 'sending' ? 'Launching...' : 'Send Transmission'}</span>
                </MagneticButton>

                {status === 'sent' && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-500 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" /> Mail client opened!
                  </span>
                )}
              </div>
            </form>
          </motion.div>

          {/* Direct Channels & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col justify-between gap-5 lg:col-span-5"
          >
            {/* Copy Email Card */}
            <div className="glass-card rounded-3xl p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-cyan-300">
                Direct Email
              </p>
              <p className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                {email}
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor
                data-cursor-label="Copy"
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-indigo-500 hover:text-indigo-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:border-cyan-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied to clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-indigo-600 dark:text-cyan-400" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links Grid */}
            <div className="grid grid-cols-2 gap-4">
              {portfolioConfig.socials.map((soc) => {
                const Icon = iconMap[soc.icon] || Mail;
                const href = soc.label === 'WhatsApp' ? whatsappHref : soc.url;
                return (
                  <a
                    key={soc.label}
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    data-cursor
                    data-cursor-label="Open"
                    className="glass-card group flex flex-col justify-between rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 transition-colors group-hover:bg-cyan-400/20 group-hover:text-cyan-400 dark:text-cyan-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="mt-4">
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {soc.label}
                      </p>
                      <p className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {soc.handle}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
