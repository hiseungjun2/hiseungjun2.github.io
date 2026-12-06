import { useState } from 'react';
import { portfolioConfig } from '../config/portfolio';
import { smoothScrollTo } from '../utils/scroll';
import { copyToClipboard } from '../utils/clipboard';

interface HeroProps {
  onOpenContact: () => void;
}

export default function Hero({ onOpenContact }: HeroProps) {
  const { name, role, description, profileImageUrl } = portfolioConfig.hero;
  const { email, socials } = portfolioConfig.contact;
  const [copied, setCopied] = useState(false);

  const currentJob = portfolioConfig.experience[0];
  const careerYears = Math.max(1, new Date().getFullYear() - 2019);
  const coreSkills = portfolioConfig.techStack
    .flatMap((category) => category.skills)
    .slice(0, 5);
  const validSocials = socials.filter(
    (link) => link.href && link.href.trim() !== '' && link.href.trim() !== '#'
  );

  const handleCtaScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      smoothScrollTo(targetElement, 700, 84);
    }
  };

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else {
      onOpenContact();
    }
  };

  return (
    <section className="pt-12 pb-20 md:pt-20 md:pb-28 px-margin-mobile md:px-gutter max-w-container-max mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full reveal active">
        {/* Left: Primary Typography & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-secondary/10 text-secondary mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <span className="font-label-md text-xs uppercase tracking-[0.14em] font-bold">
              {role}
            </span>
          </div>

          <h1 className="text-[36px] sm:text-[44px] md:text-[54px] font-extrabold tracking-tight text-primary mb-6 leading-[1.18]">
            안녕하세요, <br />
            개발자 <span className="text-secondary">{name}</span>입니다.
          </h1>

          <p className="text-[17px] md:text-body-lg text-on-surface-variant mb-10 leading-[1.7] max-w-[580px]">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
            <a
              href="#work"
              onClick={(e) => handleCtaScroll(e, 'work')}
              className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-secondary px-7 py-3.5 rounded-lg text-sm font-semibold transition-colors duration-200 w-full sm:w-auto"
            >
              <span>주요 프로젝트 보기</span>
              <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest border border-outline-variant/50 hover:border-primary text-primary px-7 py-3.5 rounded-lg text-sm font-semibold transition-colors duration-200 w-full sm:w-auto cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">mail</span>
              <span>이메일 보내기</span>
            </button>
          </div>
        </div>

        {/* Right: Structured Executive Profile Card */}
        <div className="lg:col-span-5 w-full">
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-4 pb-6 border-b border-outline-variant/20">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/30 shrink-0">
                <img
                  alt={`${name} 프로필`}
                  className="w-full h-full object-cover"
                  src={profileImageUrl}
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-primary truncate">{name}</h2>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-secondary/10 text-secondary text-[11px] font-bold">
                    재직 중
                  </span>
                </div>
                {currentJob && (
                  <p className="text-sm text-on-surface-variant truncate mt-0.5">
                    {currentJob.company} · {currentJob.role}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-6 border-b border-outline-variant/20">
              <div className="p-3.5 rounded-lg bg-surface">
                <span className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
                  Experience
                </span>
                <span className="text-2xl font-extrabold text-primary tracking-tight">
                  {careerYears}+ <span className="text-sm font-semibold text-on-surface-variant">Years</span>
                </span>
              </div>
              <div className="p-3.5 rounded-lg bg-surface">
                <span className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
                  Key Projects
                </span>
                <span className="text-2xl font-extrabold text-primary tracking-tight">
                  {portfolioConfig.projects.length}{' '}
                  <span className="text-sm font-semibold text-on-surface-variant">Systems</span>
                </span>
              </div>
            </div>

            <div className="py-6 border-b border-outline-variant/20">
              <span className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-3">
                Core Tech &amp; Focus
              </span>
              <div className="flex flex-wrap gap-2">
                {coreSkills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface text-xs font-medium border border-outline-variant/20"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Integrated Contact Block */}
            <div className="pt-5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2.5">
                Contact
              </span>
              <div className="flex items-center justify-between gap-2 p-3 rounded-lg bg-surface border border-outline-variant/20">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-secondary transition-colors min-w-0 text-left cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[17px] text-secondary shrink-0">
                    mail
                  </span>
                  <span className="truncate">{email}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="이메일 주소 복사"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                    copied
                      ? 'bg-secondary border-secondary text-on-secondary'
                      : 'bg-surface-container-lowest border-outline-variant/30 hover:border-secondary/50 text-on-surface-variant hover:text-secondary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? '복사됨' : '복사'}</span>
                </button>
              </div>

              {validSocials.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-3">
                  {validSocials.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-on-surface-variant hover:text-secondary transition-colors"
                    >
                      {link.name} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
