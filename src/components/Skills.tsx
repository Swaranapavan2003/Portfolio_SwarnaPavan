import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  'programming-backend': Code2,
  ml: Cpu,
  'dl-nlp': Brain,
  genai: Sparkles,
  libraries: Database,
  tools: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="relative bg-[#FFFDF7] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="AI, Machine Learning & Backend Stack"
          description="Capabilities spanning classical ML modeling, NLP, Generative AI retrieval, agentic orchestration, and Python API engineering."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Cpu;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="surface-card flex flex-col rounded-2xl border border-[#D7E0EB] bg-white p-6 transition-all duration-200 hover:border-[#087EBC]/45"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] text-[#087EBC]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#172B4D]">
                        {category.title}
                      </h3>
                      <p className="font-mono text-[11px] text-[#526174]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md border border-[#D7E0EB] bg-[#F4F7FB] px-2 py-0.5 font-mono text-[10px] font-medium text-[#526174]">
                    {category.skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#D7E0EB] bg-[#F4F7FB] px-3.5 py-1.5 text-xs font-medium text-[#172B4D] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087EBC]/50 hover:text-[#087EBC]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
