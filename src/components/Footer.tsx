import { portfolioConfig } from '../config/portfolio';

export default function Footer() {
  const { copyrightName, links } = portfolioConfig.footer;
  const validLinks = links.filter(
    (link) => link.href && link.href.trim() !== '' && link.href.trim() !== '#'
  );

  const handleScrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/30 w-full">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-gutter py-10 gap-4">
        <a
          href="#"
          onClick={handleScrollTop}
          className="text-lg font-extrabold tracking-tight text-primary hover:opacity-80 transition-opacity"
        >
          Seungjun<span className="text-secondary">.dev</span>
        </a>

        <p className="font-label-md text-xs text-on-surface-variant">
          © {new Date().getFullYear()} {copyrightName}. All rights reserved.
        </p>

        {validLinks.length > 0 ? (
          <div className="flex gap-6">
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
          </div>
        ) : (
          <a
            href="#"
            onClick={handleScrollTop}
            className="inline-flex items-center gap-1 text-xs font-semibold text-on-surface-variant hover:text-secondary transition-colors"
          >
            <span>맨 위로</span>
            <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
          </a>
        )}
      </div>
    </footer>
  );
}
