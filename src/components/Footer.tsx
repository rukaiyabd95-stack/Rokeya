import { PROFILE } from '../data/portfolioData';
import { downloadCvPdf } from '../utils/generateCvPdf';

const FOOTER_NAV = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#09162B] text-slate-300 border-t border-[#162D50]">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <p className="font-serif text-xl font-semibold text-white tracking-tight">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-sm text-[#C9A355] font-medium">
              {PROFILE.title} · {PROFILE.location}
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
          >
            {FOOTER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={downloadCvPdf}
              className="text-[#C9A355] hover:text-white font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Download CV
            </button>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {PROFILE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href={`mailto:${PROFILE.email}`} className="hover:text-white transition-colors">
              {PROFILE.email}
            </a>
            <span aria-hidden="true">·</span>
            <a href={`tel:${PROFILE.phone}`} className="hover:text-white transition-colors tabular-nums">
              {PROFILE.phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
