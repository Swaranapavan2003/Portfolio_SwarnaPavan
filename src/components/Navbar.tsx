import { useEffect, useState } from 'react';
import { Menu, X, Cpu } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-[#FFFDF7]/92 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-[#D7E0EB] shadow-[0_6px_24px_-12px_rgba(23,43,77,0.14)]'
          : 'border-[#D7E0EB]/70'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 justify-self-start focus:outline-none"
          aria-label={`${PERSONAL_INFO.name} - Home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] text-[#087EBC] transition-colors duration-200 group-hover:border-[#087EBC]/50">
            <Cpu className="h-4.5 w-4.5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-[#172B4D] sm:text-base">
              Swarna Pavan
            </span>
            <span className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#087EBC]">
              AI/ML Engineer
            </span>
          </div>
        </a>

        <nav
          className="hidden items-center gap-0.5 rounded-full border border-[#D7E0EB] bg-[#F4F7FB] px-1.5 py-1 lg:flex lg:justify-self-center"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-[#087EBC] shadow-sm ring-1 ring-[#D7E0EB]'
                    : 'text-[#526174] hover:text-[#172B4D]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:block" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#D7E0EB] bg-[#F4F7FB] p-2 text-[#172B4D] transition-colors hover:border-[#087EBC]/50 hover:text-[#087EBC] lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#D7E0EB] bg-[#FFFDF7]/95 backdrop-blur-md lg:hidden">
          <nav
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            aria-label="Mobile Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border border-[#087EBC]/25 bg-[#F4F7FB] text-[#087EBC]'
                      : 'text-[#526174] hover:bg-[#F4F7FB] hover:text-[#172B4D]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#087EBC]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
