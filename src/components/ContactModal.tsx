import { useEffect, useState } from 'react';
import { portfolioConfig } from '../config/portfolio';
import { copyToClipboard } from '../utils/clipboard';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const { email } = portfolioConfig.contact;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    const ok = await copyToClipboard(email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-on-background/45 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="w-full max-w-[440px] bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 sm:p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="font-label-md text-xs font-bold uppercase tracking-[0.16em] text-secondary block mb-1">
              Contact
            </span>
            <h2 id="contact-modal-title" className="text-xl font-bold text-primary">
              이메일로 연락하기
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-1.5 -mr-1.5 -mt-1 text-on-surface-variant hover:text-primary hover:bg-surface-container-low rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined block text-[20px]">close</span>
          </button>
        </div>

        <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
          PC에 기본 메일 앱이 설정되어 있지 않은 경우, 아래에서 주소를 복사하거나 웹메일(Gmail)로 바로 작성하실 수 있습니다.
        </p>

        {/* Email Copy Box */}
        <div className="flex items-center justify-between gap-2 p-3.5 rounded-lg bg-surface border border-outline-variant/30 mb-5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="material-symbols-outlined text-[18px] text-secondary shrink-0">
              mail
            </span>
            <span className="text-sm font-semibold text-primary truncate select-all">
              {email}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-bold transition-colors shrink-0 ${
              copied
                ? 'bg-secondary text-on-secondary'
                : 'bg-surface-container-lowest border border-outline-variant/40 text-primary hover:border-secondary hover:text-secondary'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? '복사 완료' : '주소 복사'}</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5">
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary hover:bg-secondary text-on-primary text-sm font-semibold transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">open_in_new</span>
            <span>Gmail 웹에서 바로 작성하기</span>
          </a>

          <a
            href={`mailto:${email}`}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant/40 hover:border-primary text-primary text-sm font-semibold transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">forward_to_inbox</span>
            <span>기본 메일 앱 열기 (Outlook / 모바일)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
