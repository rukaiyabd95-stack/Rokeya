import { useState } from 'react';
import {
  Briefcase,
  Building2,
  CalendarCheck,
  FileText,
  HeartHandshake,
  Laptop,
  Package,
  RefreshCw,
  Scale,
  TrendingUp,
  UserCheck,
  UserPlus,
  Wallet,
} from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/portfolioData';

type SkillFilter = 'all' | 'hr' | 'compliance' | 'admin';

const SKILL_FILTERS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Competencies (13)' },
  { id: 'hr', label: 'Human Resources' },
  { id: 'compliance', label: 'Compliance & Payroll' },
  { id: 'admin', label: 'Administration & Tools' },
];

const ICON_MAP: Record<SkillItem['iconName'], typeof Briefcase> = {
  UserPlus,
  Briefcase,
  RefreshCw,
  HeartHandshake,
  Wallet,
  FileText,
  CalendarCheck,
  TrendingUp,
  UserCheck,
  Scale,
  Building2,
  Package,
  Laptop,
};

export default function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('all');

  const visibleSkills =
    filter === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

  return (
    <section id="skills" className="bg-slate-50/70 border-b border-slate-200 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8C6A28]">
              Skills &amp; Expertise
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl font-semibold text-[#0F213E] tracking-tight">
              Core HR, Compliance &amp; Administrative Competencies
            </h2>
            <p className="mt-3 text-base text-slate-600 max-w-2xl">
              Practical expertise across full-cycle people operations, statutory labour law documentation, payroll coordination, and corporate office management.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter competencies by domain"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white rounded-lg border border-slate-200 self-start md:self-auto"
          >
            {SKILL_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B68D40] ${
                    isActive
                      ? 'bg-[#0F213E] text-white'
                      : 'text-slate-600 hover:text-[#0F213E]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleSkills.map((skill) => {
            const IconComponent = ICON_MAP[skill.iconName];
            return (
              <div
                key={skill.id}
                className="group rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-[#B68D40]/60 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#0F213E] text-[#C9A355] flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      {skill.categoryLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-[#0F213E] leading-snug">
                    {skill.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
