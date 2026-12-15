import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#D7E0EB] bg-[#F4F7FB] py-7">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-[#172B4D]">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-0.5 font-mono text-xs font-medium text-[#087EBC]">
            {PERSONAL_INFO.roleTitle}
          </p>
          <p className="mt-2 text-xs text-[#526174]">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs font-medium text-[#526174] transition-colors hover:text-[#087EBC]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-[#D7E0EB] bg-white p-2 text-[#526174] transition-colors hover:border-[#087EBC]/50 hover:text-[#087EBC]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-[#D7E0EB] bg-white p-2 text-[#526174] transition-colors hover:border-[#087EBC]/50 hover:text-[#087EBC]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            className="rounded-lg border border-[#D7E0EB] bg-white p-2 text-[#526174] transition-colors hover:border-[#087EBC]/50 hover:text-[#087EBC]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.phoneHref}
            aria-label="Phone"
            className="rounded-lg border border-[#D7E0EB] bg-white p-2 text-[#526174] transition-colors hover:border-[#087EBC]/50 hover:text-[#087EBC]"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
