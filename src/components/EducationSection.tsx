import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="bg-white border-b border-slate-200 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="pb-10 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8C6A28]">
              Education
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl font-semibold text-[#0F213E] tracking-tight">
              Academic Qualifications
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Formal grounding in Finance complemented by postgraduate specialization in Human Resource Management at the University of Dhaka.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className={`rounded-xl border p-6 md:p-7 flex flex-col justify-between ${
                edu.isOngoing
                  ? 'border-[#0F213E] bg-[#0F213E] text-white'
                  : 'border-slate-200 bg-slate-50/50 text-slate-900'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap
                      className={`w-5 h-5 shrink-0 ${
                        edu.isOngoing ? 'text-[#C9A355]' : 'text-[#8C6A28]'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        edu.isOngoing ? 'text-[#C9A355]' : 'text-[#8C6A28]'
                      }`}
                    >
                      {edu.degree}
                    </span>
                  </div>

                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      edu.isOngoing ? 'text-[#C9A355]' : 'text-slate-500'
                    }`}
                  >
                    {edu.statusOrYear}
                  </span>
                </div>

                <h3
                  className={`mt-4 font-serif text-xl font-semibold leading-snug ${
                    edu.isOngoing ? 'text-white' : 'text-[#0F213E]'
                  }`}
                >
                  {edu.fullTitle}
                </h3>

                <p
                  className={`mt-1.5 text-sm font-medium ${
                    edu.isOngoing ? 'text-slate-200' : 'text-slate-700'
                  }`}
                >
                  {edu.institution}
                </p>
              </div>

              <p
                className={`mt-4 pt-4 border-t text-sm leading-relaxed ${
                  edu.isOngoing
                    ? 'border-white/15 text-slate-300'
                    : 'border-slate-200/80 text-slate-600'
                }`}
              >
                {edu.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
