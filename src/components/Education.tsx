import { portfolioConfig } from '../config/portfolio';

export default function Education() {
  const educationItems = portfolioConfig.education;
  const certifications = portfolioConfig.certifications;

  return (
    <section className="py-20 md:py-28 scroll-mt-20" id="education">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="mb-14 reveal">
          <span className="font-label-md text-xs font-bold uppercase tracking-[0.16em] text-secondary block mb-2">
            Education &amp; Certifications
          </span>
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-primary mb-4">
            학력 및 자격
          </h2>
          <div className="w-16 h-1 bg-secondary rounded-sm" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 reveal">
          {/* Education Card */}
          <div className="bg-surface-container-lowest p-7 border border-outline-variant/30 hover:border-secondary/40 rounded-xl transition-colors duration-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-md bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">school</span>
              </div>
              <h3 className="text-lg font-bold text-primary">학력</h3>
            </div>
            <div className="space-y-6">
              {educationItems.map((edu) => (
                <div
                  key={edu.institution}
                  className="p-4 rounded-lg bg-surface border border-outline-variant/20"
                >
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-1.5">
                    <h4 className="text-base font-bold text-primary">{edu.institution}</h4>
                    <span className="font-label-md text-xs font-semibold text-on-surface-variant bg-surface-container-lowest px-2.5 py-1 rounded-md border border-outline-variant/20">
                      {edu.duration}
                    </span>
                  </div>
                  <p className="text-[15px] text-on-surface-variant">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Card */}
          <div className="bg-surface-container-lowest p-7 border border-outline-variant/30 hover:border-secondary/40 rounded-xl transition-colors duration-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-md bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">workspace_premium</span>
              </div>
              <h3 className="text-lg font-bold text-primary">자격증</h3>
            </div>
            <ul className="space-y-3">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-center justify-between gap-3 p-4 rounded-lg bg-surface border border-outline-variant/20"
                >
                  <span className="text-[15px] font-semibold text-on-surface">{cert.title}</span>
                  <span className="bg-secondary/10 text-secondary text-[11px] px-2.5 py-1 font-bold uppercase tracking-wider rounded-md shrink-0">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
