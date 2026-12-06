import { portfolioConfig } from '../config/portfolio';

export default function About() {
  const { paragraphs, philosophies } = portfolioConfig.about;

  return (
    <section
      className="py-20 md:py-28 bg-surface-container-lowest border-y border-outline-variant/25 scroll-mt-20"
      id="about"
    >
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="mb-12 reveal">
          <span className="font-label-md text-xs font-bold uppercase tracking-[0.16em] text-secondary block mb-2">
            About
          </span>
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-primary mb-4">
            소개
          </h2>
          <div className="w-16 h-1 bg-secondary rounded-sm" />
        </div>

        {/* Left-aligned narrative matching the global reading axis */}
        <div className="max-w-[820px] reveal mb-14 space-y-5">
          {paragraphs.map((p, index) => (
            <p
              key={index}
              className={
                index === 0
                  ? 'text-[17px] md:text-body-lg text-on-surface font-medium leading-[1.75]'
                  : 'text-body-md text-on-surface-variant leading-[1.75]'
              }
            >
              {p}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal">
          {philosophies.map((val) => (
            <div
              key={val.title}
              className="p-7 bg-surface border border-outline-variant/30 rounded-xl hover:border-secondary/40 transition-colors duration-200"
            >
              <div className="w-11 h-11 bg-secondary/10 text-secondary flex items-center justify-center rounded-md mb-5">
                <span className="material-symbols-outlined text-[22px]">{val.icon}</span>
              </div>
              <h3 className="text-[19px] font-bold text-primary mb-3 leading-snug">
                {val.title}
              </h3>
              <p className="text-[15px] text-on-surface-variant leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
