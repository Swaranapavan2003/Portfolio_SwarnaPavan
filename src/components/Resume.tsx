import { motion } from 'framer-motion';
import { Download, Eye, FileText, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ResumeProps {
  hasPdfFile: boolean;
  resumePath: string;
  resumeFilename: string;
  onOpenResumeModal: () => void;
}

export function Resume({
  hasPdfFile,
  resumePath,
  resumeFilename,
  onOpenResumeModal,
}: ResumeProps) {
  return (
    <section id="resume" className="relative bg-[#F4F7FB] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="surface-card relative overflow-hidden rounded-2xl border border-[#D7E0EB] bg-white p-6 sm:p-8"
        >
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D7E0EB] bg-[#F4F7FB] px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-[#087EBC]">
                <FileText className="h-3.5 w-3.5" />
                Curriculum Vitae
              </div>
              <h2 className="font-display text-2xl font-bold text-[#172B4D] sm:text-3xl">
                Resume — {PERSONAL_INFO.name}
              </h2>
              <p className="mt-2.5 text-base leading-[1.7] text-[#526174]">
                {PERSONAL_INFO.roleTitle}. Includes completed AI/ML internship work at Arah Infotech, multi-agent LangGraph &amp; MCP systems, RAG prototypes, and B.Tech IT credentials (CGPA 8.54/10).
              </p>
              <p className="mt-2 font-mono text-xs text-[#526174]">
                Asset filename: {resumeFilename}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {hasPdfFile ? (
                <a
                  href={resumePath}
                  download={resumeFilename}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#087EBC] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(8,126,188,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#066CA3]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume PDF
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#087EBC] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(8,126,188,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#066CA3]"
                >
                  <Download className="h-4 w-4" />
                  Download / View Resume
                </button>
              )}

              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D7E0EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#172B4D] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087EBC]/50 hover:bg-[#F4F7FB] hover:text-[#087EBC]"
              >
                <Eye className="h-4 w-4 text-[#087EBC]" />
                Quick Preview
              </button>

              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                  'Resume Request - Swarna Pavan'
                )}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D7E0EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#172B4D] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087EBC]/50 hover:bg-[#F4F7FB] hover:text-[#087EBC]"
              >
                <Mail className="h-4 w-4 text-[#087EBC]" />
                Email Request
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
