import { useState } from 'react';
import { portfolioConfig } from '../config/portfolio';

export default function Projects() {
  const projects = portfolioConfig.projects;
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});
  const [selectedCategory, setSelectedCategory] = useState('All');

  const toggleProject = (title: string) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.domain)))];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.domain === selectedCategory);

  const expandableTitles = filteredProjects
    .filter((p) => p.details && p.details.length > 0)
    .map((p) => p.title);

  const areAllExpanded =
    expandableTitles.length > 0 && expandableTitles.every((title) => !!expandedProjects[title]);

  const toggleAllVisible = () => {
    const nextValue = !areAllExpanded;
    setExpandedProjects((prev) => {
      const updated = { ...prev };
      expandableTitles.forEach((title) => {
        updated[title] = nextValue;
      });
      return updated;
    });
  };

  const getCategoryCount = (category: string) =>
    category === 'All' ? projects.length : projects.filter((p) => p.domain === category).length;

  return (
    <section
      className="py-20 md:py-28 bg-surface-container-lowest border-y border-outline-variant/25 scroll-mt-20"
      id="work"
    >
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 reveal">
          <div>
            <span className="font-label-md text-xs font-bold uppercase tracking-[0.16em] text-secondary block mb-2">
              Projects
            </span>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-primary mb-4">
              주요 프로젝트
            </h2>
            <div className="w-16 h-1 bg-secondary rounded-sm" />
          </div>

          {expandableTitles.length > 0 && (
            <button
              type="button"
              onClick={toggleAllVisible}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-outline-variant/40 bg-surface hover:border-secondary/50 text-xs font-semibold text-on-surface-variant hover:text-secondary transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">
                {areAllExpanded ? 'unfold_less' : 'unfold_more'}
              </span>
              <span>{areAllExpanded ? '전체 상세 접기' : '전체 상세 펼치기'}</span>
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex overflow-x-auto gap-2.5 mb-10 pb-1 -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0 md:flex-wrap scrollbar-none reveal">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            const count = getCategoryCount(category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-200 whitespace-nowrap focus:outline-none ${
                  isSelected
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface border border-outline-variant/30 text-on-surface-variant hover:border-secondary/40 hover:text-primary'
                }`}
              >
                <span>{category === 'All' ? '전체보기' : category}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[11px] font-bold ${
                    isSelected
                      ? 'bg-on-secondary/20 text-on-secondary'
                      : 'bg-surface-container-low text-on-surface-variant'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start reveal">
          {filteredProjects.map((proj) => {
            const isExpanded = !!expandedProjects[proj.title];
            const hasDetails = !!(proj.details && proj.details.length > 0);

            return (
              <article
                key={proj.title}
                onClick={() => hasDetails && toggleProject(proj.title)}
                className={`group flex flex-col bg-surface border border-outline-variant/30 hover:border-secondary/45 p-6 sm:p-7 rounded-xl transition-colors duration-200 ${
                  hasDetails ? 'cursor-pointer' : ''
                }`}
              >
                {/* Metadata Header */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="bg-secondary/10 text-secondary px-2.5 py-1 font-label-md text-xs font-bold uppercase tracking-wider rounded-md">
                    {proj.domain}
                  </span>
                  {proj.duration && (
                    <div className="flex items-center gap-1.5 text-xs font-medium text-on-surface-variant select-none">
                      <span className="material-symbols-outlined text-[15px]">calendar_today</span>
                      <span>{proj.duration}</span>
                    </div>
                  )}
                </div>

                {/* Title & Summary */}
                <h3 className="text-[20px] font-bold text-primary leading-snug mb-2 transition-colors group-hover:text-secondary">
                  {proj.title}
                </h3>
                <p className="text-[15px] text-on-surface-variant leading-relaxed mb-5">
                  {proj.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {proj.tech.map((techItem) => (
                    <span
                      key={techItem}
                      className="bg-surface-container-lowest border border-outline-variant/30 text-on-surface px-2.5 py-1 text-xs font-medium rounded-md"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>

                {/* Expandable Details */}
                {hasDetails && (
                  <div
                    className="mt-5 border-t border-outline-variant/25 pt-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => toggleProject(proj.title)}
                      aria-expanded={isExpanded}
                      className="w-full flex items-center justify-between text-xs font-bold text-secondary hover:text-secondary-container transition-colors py-0.5"
                    >
                      <span>{isExpanded ? '상세 수행 내용 접기' : '상세 수행 내용 보기'}</span>
                      <span
                        className={`material-symbols-outlined text-[18px] transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      >
                        keyboard_arrow_down
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isExpanded
                          ? 'grid-rows-[1fr] opacity-100 mt-4'
                          : 'grid-rows-[0fr] opacity-0 mt-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-4 pt-1">
                          {proj.details!.map((group, idx) => (
                            <div key={idx} className="space-y-2">
                              <h4 className="text-sm font-bold text-primary flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                                <span>{group.title}</span>
                              </h4>
                              {group.items.length > 0 && (
                                <ul className="space-y-1.5 pl-3.5 ml-[3px] border-l-2 border-secondary/20">
                                  {group.items.map((item, itemIdx) => (
                                    <li
                                      key={itemIdx}
                                      className="text-sm text-on-surface-variant leading-relaxed list-none"
                                    >
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
