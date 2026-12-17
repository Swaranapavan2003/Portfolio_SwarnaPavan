import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable; direct mailto link remains available
    }
  };

  return (
    <section id="contact" className="relative bg-[#FFFDF7] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Intelligent Together"
          description="I'm open to AI/ML, Generative AI, Agentic AI and Python AI engineering opportunities. Feel free to connect with me directly."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {/* Email Card */}
          <div className="surface-card flex flex-col justify-between rounded-2xl border border-[#D7E0EB] bg-white p-6 md:col-span-2 lg:col-span-1">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] text-[#087EBC]">
                  <Mail className="h-5 w-5" />
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D7E0EB] bg-[#F4F7FB] px-3 py-1.5 font-mono text-[11px] font-medium text-[#172B4D] transition-colors hover:border-[#087EBC] hover:text-[#087EBC]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#526174]">
                Email Directly
              </p>
              <p className="mt-1 break-all text-base font-semibold text-[#172B4D]">
                {PERSONAL_INFO.email}
              </p>
            </div>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="mt-5 inline-flex min-h-[40px] w-fit items-center gap-2 rounded-xl bg-[#087EBC] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#066CA3]"
            >
              Send an Email
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Phone & Location Card */}
          <div className="surface-card flex flex-col justify-between gap-4 rounded-2xl border border-[#D7E0EB] bg-white p-6">
            <a
              href={PERSONAL_INFO.phoneHref}
              className="group flex items-start gap-3.5 rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] p-4 transition-colors hover:border-[#087EBC]/50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D7E0EB] bg-white text-[#087EBC]">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#526174]">
                  Phone
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#172B4D] group-hover:text-[#087EBC]">
                  {PERSONAL_INFO.phone}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-3.5 rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D7E0EB] bg-white text-[#087EBC]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#526174]">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#172B4D]">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>
          </div>

          {/* LinkedIn & GitHub Card */}
          <div className="surface-card flex flex-col justify-between gap-4 rounded-2xl border border-[#D7E0EB] bg-white p-6">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] p-4 transition-colors hover:border-[#087EBC]/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D7E0EB] bg-white text-[#087EBC]">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#526174]">
                    Professional Network
                  </p>
                  <p className="text-sm font-semibold text-[#172B4D] group-hover:text-[#087EBC]">
                    LinkedIn Profile
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#526174] transition-colors group-hover:text-[#087EBC]" />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] p-4 transition-colors hover:border-[#087EBC]/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D7E0EB] bg-white text-[#087EBC]">
                  <Github className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#526174]">
                    Repositories &amp; Code
                  </p>
                  <p className="text-sm font-semibold text-[#172B4D] group-hover:text-[#087EBC]">
                    GitHub Profile
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#526174] transition-colors group-hover:text-[#087EBC]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
