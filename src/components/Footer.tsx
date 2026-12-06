import { useState } from 'react';
import { portfolioConfig } from '../config/portfolio';
import { copyToClipboard } from '../utils/clipboard';

interface FooterProps {
  onOpenContact: () => void;
}

export default function Footer({ onOpenContact }: FooterProps) {
  const { copyrightName, links } = portfolioConfig.footer;
  const { email } = portfolioConfig.contact;
  const [copied, setCopied] = useState(false);

  const validLinks = links.filter(
    (link) => link.href && link.href.trim() !== '' && link.href.trim() !== '#'
  );

  const handleScrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    <footer className="bg-surface-container-lowest border-t border-outline-variant/30 w-full">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-12">
        {/* Top Row: Brand & Direct Email */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-outline-variant/20">
          <div>
            <a
              href="#"
              onClick={handleScrollTop}
              className="text-xl font-extrabold tracking-tight text-primary hover:opacity-80 transition-opacity"
            >
              Seungjun<span className="text-secondary">.dev</span>
            </a>
            <p className="text-sm text-on-surface-variant mt-1">
              채용 및 프로젝트 협업 관련 문의는 이메일로 편하게 연락해 주세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface border border-outline-variant/30 hover:border-secondary/50 text-sm font-semibold text-primary hover:text-secondary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px] text-secondary">mail</span>
              <span className="break-all">{email}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                copied
                  ? 'bg-secondary text-on-secondary'
                  : 'bg-surface-container-low hover:bg-secondary/10 text-on-surface-variant hover:text-secondary'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]">
                {copied ? 'check' : 'content_copy'}
              </span>
              <span>{copied ? '복사됨' : '주소 복사'}</span>
            </button>
          </div>
        </div>

        {/* Bottom Row: Copyright, Socials & Back to Top */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-6">
          <p className="font-label-md text-xs text-on-surface-variant">
            © {new Date().getFullYear()} {copyrightName}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {validLinks.map((link) => (
              <a
                key={link.name}
                className="text-on-surface-variant hover:text-secondary font-label-md text-xs transition-colors"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#"
              onClick={handleScrollTop}
              className="inline-flex items-center gap-1 text-xs font-semibold text-on-surface-variant hover:text-secondary transition-colors"
            >
              <span>맨 위로</span>
              <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
