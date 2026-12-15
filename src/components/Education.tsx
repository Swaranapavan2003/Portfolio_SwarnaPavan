import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="relative bg-[#F4F7FB] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          description="Undergraduate engineering foundation in Information Technology, computing systems, and machine learning."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="surface-card rounded-2xl border border-[#D7E0EB] bg-white p-6 transition-all duration-200 hover:border-[#087EBC]/45 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] text-[#087EBC]">
                <GraduationCap className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-[#172B4D] sm:text-2xl">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-base font-medium text-[#087EBC]">
                  {EDUCATION.institution}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-[#526174]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#087EBC]" />
                    {EDUCATION.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#087EBC]" />
                    {EDUCATION.duration}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-left sm:text-right">
              <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 sm:justify-end">
                <Award className="h-3.5 w-3.5" />
                Cumulative GPA
              </p>
              <p className="mt-0.5 font-display text-2xl font-bold text-[#172B4D]">
                {EDUCATION.cgpa}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-[#D7E0EB] pt-5">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#172B4D]">
              Core Academic Focus
            </p>
            <div className="flex flex-wrap gap-2">
              {EDUCATION.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-lg border border-[#D7E0EB] bg-[#F4F7FB] px-3 py-1.5 text-xs font-medium text-[#172B4D]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
