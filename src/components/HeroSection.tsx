import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, Mail, MapPin, Check, User } from 'lucide-react';
import { PROFILE, PROFILE_HIGHLIGHTS } from '../data/portfolioData';
import { downloadCvPdf } from '../utils/generateCvPdf';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    downloadCvPdf();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-14 md:pt-16 md:pb-20">
        {/* Two-column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Executive Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              {/* Unboxed Metadata Kicker (Zero-Pill Rule) */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-sm font-medium text-[#8C6A28] tracking-wide mb-5">
                <span>HR Operations</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Recruitment</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Employee Relations</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Administration</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-[#0F213E] leading-[1.12] max-w-2xl">
                {PROFILE.name}
              </h1>

              <p className="mt-3 text-lg sm:text-xl font-semibold text-slate-700 tracking-tight">
                {PROFILE.title}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                <MapPin className="w-4 h-4 text-[#B68D40] shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>5+ Years Experience</span>
              </div>

              <p className="mt-6 text-base text-slate-600 leading-relaxed max-w-[65ch]">
                {PROFILE.intro}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#0F213E] hover:bg-[#162D50] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
              >
                {downloaded ? (
                  <>
                    <Check className="w-4 h-4 text-[#C9A355]" aria-hidden="true" />
                    <span>CV Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-[#C9A355]" aria-hidden="true" />
                    <span>Download CV</span>
                  </>
                )}
              </button>

              <a
                href="#experience"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F213E] bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
              >
                <span>Explore My Experience</span>
                <ArrowDownRight className="w-4 h-4 text-[#8C6A28]" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 hover:text-[#0F213E] underline decoration-slate-300 underline-offset-4 hover:decoration-[#B68D40] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
              >
                <Mail className="w-4 h-4 text-[#8C6A28]" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Executive Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[360px] lg:min-h-[450px] rounded-xl overflow-hidden border border-slate-200 bg-[#0F213E]">
              {/* Subtle Gold Top Hairline */}
              <div className="absolute top-0 inset-x-0 h-1 bg-[#B68D40] z-10" />

              {!imgError ? (
                <img
                  src={PROFILE.portraitPath}
                  alt="Rokeya Akter Tripti, HR & Admin Professional"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover object-[50%_18%]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0F213E] to-[#162D50] text-white">
                  <div className="w-20 h-20 rounded-full border border-[#C9A355]/50 flex items-center justify-center mb-4">
                    <User className="w-9 h-9 text-[#C9A355]" aria-hidden="true" />
                  </div>
                  <p className="font-serif text-xl font-semibold">{PROFILE.name}</p>
                  <p className="text-sm text-slate-300 mt-1">{PROFILE.title}</p>
                </div>
              )}

              {/* Measured Scrim & Clean Caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09162B]/90 via-[#09162B]/55 to-transparent p-6 pt-16">
                <p className="text-xs font-medium tracking-wide text-[#C9A355]">
                  Nexdecade Technology (Pvt.) Ltd.
                </p>
                <p className="text-sm font-medium text-white mt-0.5">
                  HR &amp; Admin Executive · Dhaka, Bangladesh
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Professional Profile Band below Hero Split */}
        <div
          id="profile"
          className="mt-14 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {PROFILE_HIGHLIGHTS.map((item) => (
            <div key={item.id} className="flex flex-col">
              <span className="font-serif text-2xl md:text-3xl font-semibold text-[#0F213E] tabular-nums tracking-tight">
                {item.value}
              </span>
              <span className="mt-1.5 text-sm font-semibold text-[#8C6A28]">
                {item.label}
              </span>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
