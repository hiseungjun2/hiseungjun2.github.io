import { portfolioConfig } from '../config/portfolio';

export default function Experience() {
  const experiences = portfolioConfig.experience;

  return (
    <section className="py-20 md:py-28 scroll-mt-20" id="experience">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="mb-14 reveal">
          <span className="font-label-md text-xs font-bold uppercase tracking-[0.16em] text-secondary block mb-2">
            Experience
          </span>
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-primary mb-4">
            경력 사항
          </h2>
          <div className="w-16 h-1 bg-secondary rounded-sm" />
        </div>

        {/* Continuous vertical timeline */}
        <div className="relative pl-7 md:pl-10 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-outline-variant/40 space-y-8 reveal">
          {experiences.map((exp) => {
            const isCurrent = exp.duration.toLowerCase().includes('present');
            return (
              <div key={exp.company} className="group relative">
                {/* Timeline node */}
                <div
                  className={`absolute -left-7 md:-left-10 top-7 w-4 h-4 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'bg-secondary ring-4 ring-secondary/15'
                      : 'bg-background border-[3px] border-outline-variant group-hover:border-secondary'
                  }`}
                />

                <div className="bg-surface-container-lowest border border-outline-variant/30 group-hover:border-secondary/40 rounded-xl p-6 md:p-8 transition-colors duration-200">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap mb-1">
                        <h3 className="text-xl font-bold text-primary">{exp.company}</h3>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-md bg-secondary text-on-secondary text-[11px] font-bold tracking-wide">
                            재직 중
                          </span>
                        )}
                      </div>
                      <p className="font-label-md text-xs text-secondary font-bold uppercase tracking-wider">
                        {exp.role}
                      </p>
                    </div>
                    <span
                      className={`font-label-md text-xs px-3 py-1.5 rounded-md w-fit shrink-0 ${
                        isCurrent
                          ? 'bg-secondary/10 text-secondary font-bold'
                          : 'bg-surface-container-low text-on-surface-variant font-semibold'
                      }`}
                    >
                      {exp.duration}
                    </span>
                  </div>

                  <p className="text-body-md text-on-surface-variant leading-relaxed mb-6 max-w-[820px]">
                    {exp.description}
                  </p>

                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="space-y-2.5 pt-5 border-t border-outline-variant/20">
                      {exp.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                          <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5 select-none shrink-0">
                            check_circle
                          </span>
                          <span className="text-[15px] text-on-surface leading-relaxed">
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
