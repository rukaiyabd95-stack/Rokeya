import { useState } from 'react';
import { Building2, CheckCircle2 } from 'lucide-react';
import { ABOUT_PARAGRAPHS, PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-slate-50/70 border-b border-slate-200 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Section Intro + Architectural Visual */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8C6A28]">
              About Me
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl font-semibold text-[#0F213E] tracking-tight">
              People Operations Grounded in Governance and Care
            </h2>

            <div className="mt-8 rounded-xl overflow-hidden border border-slate-200 bg-white">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0F213E]">
                {!imgError ? (
                  <img
                    src={PROFILE.officeBackdropPath}
                    alt="Modern executive corporate boardroom environment"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#0F213E] text-white p-6">
                    <Building2 className="w-10 h-10 text-[#C9A355]" aria-hidden="true" />
                  </div>
                )}
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-sm font-semibold text-[#0F213E]">
                  Target Leadership &amp; HR Appointments
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Open to impactful corporate opportunities across Dhaka where structured HR systems and administrative excellence drive organizational growth.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PROFILE.targetRoles.map((role) => (
                    <div
                      key={role}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[#B68D40] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Biography */}
          <div className="lg:col-span-7 lg:pl-4">
            <div className="space-y-5 text-base text-slate-700 leading-[1.75]">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Key Career Pillars */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6A28]">
                  01. HR &amp; Compliance
                </p>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Recruitment, onboarding, attendance, payroll inputs, and Bangladesh Labour Law compliance.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6A28]">
                  02. Admin &amp; Finance
                </p>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Office administration, procurement, inventory control, and financial reconciliation from prior accounting tenure.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6A28]">
                  03. Academic Rigor
                </p>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Ongoing MPHRM at the University of Dhaka built upon a BBA in Finance from National University.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
