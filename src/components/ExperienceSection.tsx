import { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, Calendar, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { EXPERIENCES, type ExperienceItem } from '../data/portfolioData';

type RoleFilter = 'all' | 'hr' | 'accounts' | 'service';

const FILTER_OPTIONS: { id: RoleFilter; label: string }[] = [
  { id: 'all', label: 'All Experience' },
  { id: 'hr', label: 'HR & Administration' },
  { id: 'accounts', label: 'Accounts & Finance' },
  { id: 'service', label: 'Customer Service' },
];

export default function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<RoleFilter>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    nexdecade: true,
    pmk: true,
    digicon: true,
  });

  const filteredExperiences =
    activeFilter === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.focusArea === activeFilter);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="experience" className="bg-white border-b border-slate-200 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Interactive Role Focus Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8C6A28]">
              Work Experience
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl font-semibold text-[#0F213E] tracking-tight">
              Career Timeline &amp; Corporate Tenure
            </h2>
            <p className="mt-3 text-base text-slate-600 max-w-2xl">
              Over five years of progressive contribution across HR &amp; administration, financial accounting, and corporate client service.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter career timeline by function"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B68D40] ${
                    isActive
                      ? 'bg-[#0F213E] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0F213E]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Career Timeline List */}
        <div className="mt-10 space-y-6">
          {filteredExperiences.map((exp: ExperienceItem, index: number) => {
            const isExpanded = expandedIds[exp.id] ?? true;
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden"
              >
                {/* Top Hairline Accent for Current Role */}
                {exp.id === 'nexdecade' && (
                  <div className="h-[3px] w-full bg-[#B68D40]" />
                )}

                <div className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                      {/* Clean Unboxed Metadata */}
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#8C6A28]">
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          {exp.period}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span>{exp.durationNote}</span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                          {exp.location}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#0F213E]">
                        {exp.role}
                      </h3>

                      <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-700">
                        <Building2 className="w-4 h-4 text-[#B68D40] shrink-0" aria-hidden="true" />
                        <span>{exp.organization}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpand(exp.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F213E] bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B68D40]"
                    >
                      <span>{isExpanded ? 'Hide Responsibilities' : 'View Responsibilities'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <p className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed max-w-[75ch]">
                    {exp.summary}
                  </p>

                  {isExpanded && (
                    <div className="mt-6 pt-5 border-t border-slate-100">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3.5">
                        Key Responsibilities
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
                        {exp.responsibilities.map((task, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 bg-[#B68D40] shrink-0"
                            />
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
