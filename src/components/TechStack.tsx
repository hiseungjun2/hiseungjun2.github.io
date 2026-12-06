import { portfolioConfig, type SkillItem } from '../config/portfolio';

const LEVEL_META: Record<
  SkillItem['level'],
  { badgeClass: string; barWidth: string; barClass: string }
> = {
  Expert: {
    badgeClass: 'bg-secondary text-on-secondary',
    barWidth: 'w-full',
    barClass: 'bg-secondary',
  },
  Advanced: {
    badgeClass: 'bg-secondary/10 text-secondary border border-secondary/20',
    barWidth: 'w-4/5',
    barClass: 'bg-secondary/75',
  },
  Intermediate: {
    badgeClass: 'bg-surface-container-low text-on-surface-variant',
    barWidth: 'w-3/5',
    barClass: 'bg-secondary/50',
  },
  Beginner: {
    badgeClass: 'bg-surface-container-low text-on-surface-variant',
    barWidth: 'w-2/5',
    barClass: 'bg-secondary/35',
  },
};

const CATEGORY_SUMMARY: Record<string, string> = {
  Frontend: 'UI Engineering & Enterprise Client',
  Backend: 'Service Architecture & RDBMS',
  'Infra & DevOps': 'Cloud Environment & Operations',
};

export default function TechStack() {
  const categories = portfolioConfig.techStack;

  return (
    <section
      className="bg-surface-container-low border-b border-outline-variant/25 py-20 md:py-28 scroll-mt-20"
      id="tech"
    >
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="mb-14 reveal">
          <span className="font-label-md text-xs font-bold uppercase tracking-[0.16em] text-secondary block mb-2">
            Tech Stack
          </span>
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-primary mb-4">
            기술 스택
          </h2>
          <div className="w-16 h-1 bg-secondary rounded-sm" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="bg-surface-container-lowest p-7 border border-outline-variant/30 rounded-xl hover:border-secondary/40 transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-md bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">{cat.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary leading-tight">{cat.title}</h3>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {CATEGORY_SUMMARY[cat.title] ?? 'Technical Domain'}
                    </p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {cat.skills.map((skill) => {
                    const meta = LEVEL_META[skill.level];
                    return (
                      <li key={skill.name} className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[15px] font-semibold text-on-surface">
                            {skill.name}
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 font-bold uppercase tracking-wider rounded-md ${meta.badgeClass}`}
                          >
                            {skill.level}
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-surface-container-low rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${meta.barWidth} ${meta.barClass}`} />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-7 pt-4 border-t border-outline-variant/20 flex items-center justify-between text-xs text-on-surface-variant">
                <span>등록 기술</span>
                <span className="font-bold text-primary">{cat.skills.length}개 항목</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
