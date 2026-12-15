import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  hasPdfFile: boolean;
  resumePath: string;
  resumeFilename: string;
  onOpenResumeModal: () => void;
}

export function Hero({
  hasPdfFile,
  resumePath,
  resumeFilename,
  onOpenResumeModal,
}: HeroProps) {
  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-white pb-10 pt-24 sm:pb-12 sm:pt-28 lg:pb-14 lg:pt-28"
    >
      {/* Subtle Light Top Accent Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#F4F7FB] via-[#F4F7FB]/50 to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          {/* 1. Availability Label */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            {PERSONAL_INFO.availability}
          </div>

          {/* 2. Professional Name */}
          <p className="font-display text-xl font-semibold tracking-tight text-[#172B4D] sm:text-2xl">
            {PERSONAL_INFO.name}
          </p>

          {/* 3. Main Heading */}
          <h1 className="mt-2 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            <span className="text-gradient-ai">{PERSONAL_INFO.heroHeading}</span>
          </h1>

          {/* 4. Professional Qualification & Fresher Status */}
          <p className="mt-3 font-mono text-xs font-medium tracking-wide text-[#087EBC] sm:text-sm">
            {PERSONAL_INFO.qualification}
          </p>

          {/* 5. Professional Introduction */}
          <p className="mt-5 max-w-[60ch] text-base leading-[1.75] text-[#526174] sm:text-[17.5px]">
            {PERSONAL_INFO.heroIntro}
          </p>

          {/* 6. Core Technology Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {PERSONAL_INFO.heroHighlights.map((item) => (
              <span
                key={item}
                className="inline-flex h-8 items-center rounded-lg border border-[#D7E0EB] bg-[#F4F7FB] px-3 font-mono text-xs font-medium text-[#172B4D] transition-colors duration-200 hover:border-[#087EBC]/50 hover:text-[#087EBC]"
              >
                {item}
              </span>
            ))}
          </div>

          {/* 7. Three Prominent Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#087EBC] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(8,126,188,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#066CA3] focus:outline-none focus:ring-2 focus:ring-[#087EBC]/40"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            {hasPdfFile ? (
              <a
                href={resumePath}
                download={resumeFilename}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#D7E0EB] bg-white px-5 py-3 text-sm font-semibold text-[#172B4D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087EBC]/50 hover:bg-[#F4F7FB] hover:text-[#087EBC]"
              >
                <Download className="h-4 w-4 text-[#087EBC]" />
                Download Resume
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#D7E0EB] bg-white px-5 py-3 text-sm font-semibold text-[#172B4D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087EBC]/50 hover:bg-[#F4F7FB] hover:text-[#087EBC]"
              >
                <Download className="h-4 w-4 text-[#087EBC]" />
                Download Resume
              </button>
            )}

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#D7E0EB] bg-white px-5 py-3 text-sm font-semibold text-[#172B4D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087EBC]/50 hover:bg-[#F4F7FB] hover:text-[#087EBC]"
            >
              <Mail className="h-4 w-4 text-[#087EBC]" />
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Right Column: Clean Larger Profile Photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[330px] sm:max-w-[400px] lg:max-w-[470px]">
            <div className="overflow-hidden rounded-2xl border border-[#D7E0EB] bg-white shadow-[0_22px_50px_-16px_rgba(23,43,77,0.18)]">
              <img
                src="./swarna-pavan.jpg"
                alt="Swarna Pavan"
                className="aspect-square w-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
