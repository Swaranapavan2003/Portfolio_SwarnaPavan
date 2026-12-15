import { motion } from 'framer-motion';
import { AudioLines, Cpu, Server, Sparkles, Workflow } from 'lucide-react';
import { ABOUT_SECTION } from '../data/portfolioData';

const FOCUS_ICONS = [Sparkles, Workflow, Server, Cpu, AudioLines];

export function About() {
  return (
    <section id="about" className="relative bg-[#F4F7FB] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D7E0EB] bg-white px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#087EBC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A6C7]" />
              {ABOUT_SECTION.eyebrow}
            </div>

            <h2 className="font-display text-3xl font-bold leading-[1.15] tracking-tight text-[#172B4D] sm:text-4xl lg:text-[2.5rem]">
              {ABOUT_SECTION.heading}
            </h2>

            <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#087EBC]">
              {ABOUT_SECTION.subheading}
            </p>

            <div className="mt-4 max-w-[65ch] space-y-4 text-base leading-[1.75] text-[#526174] sm:text-[17px]">
              {ABOUT_SECTION.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Five Compact Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col gap-3.5 lg:col-span-5 lg:pt-11"
          >
            {ABOUT_SECTION.focusAreas.map((area, index) => {
              const Icon = FOCUS_ICONS[index] ?? Sparkles;
              return (
                <div
                  key={area.title}
                  className="surface-card group rounded-2xl border border-[#D7E0EB] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087EBC]/45"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] text-[#087EBC] transition-colors duration-200 group-hover:border-[#087EBC]/40 group-hover:bg-[#087EBC]/10">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#172B4D] sm:text-lg">
                        {area.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#526174]">
                        {area.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
