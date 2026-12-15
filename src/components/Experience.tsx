import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="relative bg-[#F4F7FB] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Applied AI/ML Internship Experience"
          description="Hands-on engineering contributions to an adaptive AI interviewing platform using FastAPI, WebSockets, speech pipelines, and LLM integrations."
        />

        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-[#087EBC] via-[#D7E0EB] to-transparent"
          />

          {EXPERIENCES.map((exp) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45 }}
              className="surface-card relative rounded-2xl border border-[#D7E0EB] bg-white p-6 transition-all duration-200 hover:border-[#087EBC]/45 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#087EBC] bg-white sm:-left-[33px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#087EBC]" />
              </span>

              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D7E0EB] pb-5">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 font-mono text-xs font-semibold text-emerald-700">
                      {exp.statusBadge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#526174]">
                      <Calendar className="h-3.5 w-3.5 text-[#087EBC]" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#526174]">
                      <MapPin className="h-3.5 w-3.5 text-[#087EBC]" />
                      {exp.location}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#172B4D]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-base font-medium text-[#087EBC]">
                    <Briefcase className="h-4 w-4" />
                    {exp.company}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-base leading-[1.7] text-[#526174] sm:text-[17px]">
                {exp.summary}
              </p>

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#172B4D]">
                  Key Contributions &amp; Engineering Deliverables
                </h4>
                <ul className="space-y-3">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#526174]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#087EBC]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#D7E0EB] pt-5">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#D7E0EB] bg-[#F4F7FB] px-2.5 py-1 font-mono text-xs font-medium text-[#172B4D]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
