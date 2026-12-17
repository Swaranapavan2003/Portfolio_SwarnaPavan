import { motion } from 'framer-motion';
import { Award, BadgeCheck, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Certifications() {
  return (
    <section id="certifications" className="relative bg-[#FFFDF7] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Internship & Technical Credentials"
          description="Verified completion credentials across applied AI/ML engineering and Python development."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={`${cert.title}-${cert.issuer}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="surface-card flex flex-col justify-between rounded-2xl border border-[#D7E0EB] bg-white p-6 transition-all duration-200 hover:border-[#087EBC]/45"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] text-[#087EBC]">
                    <Award className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-[#D7E0EB] bg-[#F4F7FB] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#526174]">
                    {cert.category}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#172B4D]">
                  {cert.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#087EBC]">
                  <BadgeCheck className="h-4 w-4 shrink-0" />
                  {cert.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#526174]">
                  {cert.description}
                </p>
              </div>

              {cert.certificateUrl && (
                <div className="mt-5 border-t border-[#D7E0EB] pt-4">
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] px-3.5 py-2 font-mono text-xs font-medium text-[#172B4D] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087EBC] hover:bg-white hover:text-[#087EBC]"
                  >
                    View Certificate
                    <ExternalLink className="h-3.5 w-3.5 text-[#087EBC]" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
