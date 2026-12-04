import { useState } from 'react';
import { portfolioConfig } from '../config/portfolio';

export default function Contact() {
  const { email, socials } = portfolioConfig.contact;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const validSocials = socials.filter(
    (link) => link.href && link.href.trim() !== '' && link.href.trim() !== '#'
  );

  return (
    <section className="bg-primary py-24 md:py-28 text-center scroll-mt-20" id="contact">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter reveal">
        <span className="font-label-md text-xs font-bold uppercase tracking-[0.2em] text-secondary-fixed-dim block mb-4">
          Contact
        </span>
        <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-on-primary mb-4">
          함께 혁신을 만들어갈 파트너를 찾습니다.
        </h2>
        <p className="text-body-md text-on-primary/70 max-w-[520px] mx-auto mb-10">
          프로젝트 협업이나 채용 관련 문의는 아래 이메일로 편하게 연락해 주세요.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-container text-on-secondary px-7 py-3.5 rounded-lg text-sm font-semibold transition-colors duration-200 w-full sm:w-auto"
            href={`mailto:${email}`}
          >
            <span className="material-symbols-outlined text-[18px]">mail</span>
            <span className="break-all">{email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-2 border border-on-primary/25 hover:border-on-primary text-on-primary px-5 py-3.5 rounded-lg text-sm font-semibold transition-colors duration-200 w-full sm:w-auto"
          >
            <span className="material-symbols-outlined text-[18px]">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? '이메일 복사됨' : '주소 복사'}</span>
          </button>
        </div>

        {validSocials.length > 0 && (
          <div className="flex justify-center gap-8 mt-12 pt-8 border-t border-on-primary/10 max-w-[360px] mx-auto">
            {validSocials.map((link) => (
              <a
                key={link.name}
                className="text-on-primary/75 hover:text-secondary-fixed-dim transition-colors"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="font-label-md text-xs uppercase tracking-widest">{link.name}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
