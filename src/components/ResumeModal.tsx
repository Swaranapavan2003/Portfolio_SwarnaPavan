import { X, Printer, Mail, FileCheck2, Info } from 'lucide-react';
import {
  ABOUT_SECTION,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PERSONAL_INFO,
  PROJECTS,
  RESUME_FILENAME,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  hasPdfFile: boolean;
  resumePath: string;
}

export function ResumeModal({
  isOpen,
  onClose,
  hasPdfFile,
  resumePath,
}: ResumeModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B4D]/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#D7E0EB] bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#D7E0EB] pb-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087EBC]">
              Candidate Profile &amp; Resume Summary
            </p>
            <h3
              id="resume-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#172B4D]"
            >
              {PERSONAL_INFO.name}
            </h3>
            <p className="text-sm text-[#526174]">{PERSONAL_INFO.roleTitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="rounded-lg border border-[#D7E0EB] bg-[#F4F7FB] p-2 text-[#526174] transition-colors hover:text-[#172B4D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!hasPdfFile && (
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold">
                Resume PDF file not yet placed in public assets
              </p>
              <p className="mt-0.5">
                To enable direct one-click PDF download, place your uploaded PDF at{' '}
                <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[11px]">
                  public/{RESUME_FILENAME}
                </code>
                .
              </p>
            </div>
          </div>
        )}

        <div className="mt-5 space-y-5 text-sm text-[#526174]">
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] p-3.5 font-mono text-xs text-[#172B4D]">
            <span>{PERSONAL_INFO.location}</span>
            <span>{PERSONAL_INFO.email}</span>
            <span>{PERSONAL_INFO.phone}</span>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087EBC]">
              Summary
            </h4>
            <p className="mt-1.5 leading-relaxed">
              {ABOUT_SECTION.paragraphs[0]} {ABOUT_SECTION.paragraphs[1]}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087EBC]">
              Internship Experience
            </h4>
            {EXPERIENCES.map((exp) => (
              <div key={exp.company} className="mt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-[#172B4D]">
                    {exp.role} — {exp.company}
                  </p>
                  <span className="font-mono text-xs text-[#526174]">
                    {exp.duration} ({exp.statusBadge})
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#526174]">
                  {exp.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087EBC]">
              Projects
            </h4>
            <ul className="mt-1.5 space-y-1.5 text-xs">
              {PROJECTS.map((proj) => (
                <li key={proj.id}>
                  <span className="font-semibold text-[#172B4D]">{proj.title}:</span>{' '}
                  {proj.description}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087EBC]">
                Education
              </h4>
              <p className="mt-1 font-semibold text-[#172B4D]">{EDUCATION.degree}</p>
              <p className="text-xs text-[#526174]">
                {EDUCATION.institution}, {EDUCATION.location}
              </p>
              <p className="font-mono text-xs font-medium text-[#087EBC]">
                {EDUCATION.duration} · CGPA: {EDUCATION.cgpa}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087EBC]">
                Certifications
              </h4>
              <ul className="mt-1 space-y-1 text-xs text-[#526174]">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.title}>
                    {c.title} — {c.issuer}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#D7E0EB] pt-4">
          {hasPdfFile && (
            <a
              href={resumePath}
              download={RESUME_FILENAME}
              className="inline-flex items-center gap-2 rounded-xl bg-[#087EBC] px-4 py-2 text-xs font-semibold text-white hover:bg-[#066CA3]"
            >
              <FileCheck2 className="h-4 w-4" />
              Download PDF
            </a>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D7E0EB] bg-white px-4 py-2 text-xs font-semibold text-[#172B4D] hover:border-[#087EBC]/50 hover:bg-[#F4F7FB]"
          >
            <Printer className="h-4 w-4 text-[#087EBC]" />
            Print / Save Summary as PDF
          </button>
          <a
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
              'Resume Request - Swarna Pavan (AI/ML Engineer)'
            )}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D7E0EB] bg-white px-4 py-2 text-xs font-semibold text-[#172B4D] hover:border-[#087EBC]/50 hover:bg-[#F4F7FB]"
          >
            <Mail className="h-4 w-4 text-[#087EBC]" />
            Request PDF via Email
          </a>
        </div>
      </div>
    </div>
  );
}
