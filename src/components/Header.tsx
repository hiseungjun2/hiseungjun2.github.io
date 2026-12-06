import { useState, useEffect } from 'react';
import { smoothScrollTo } from '../utils/scroll';

const NAV_ITEMS = [
  { label: '소개', href: '#about', id: 'about' },
  { label: '경력', href: '#experience', id: 'experience' },
  { label: '프로젝트', href: '#work', id: 'work' },
  { label: '기술 스택', href: '#tech', id: 'tech' },
  { label: '학력 및 자격', href: '#education', id: 'education' },
];

interface HeaderProps {
  onOpenContact: () => void;
}

export default function Header({ onOpenContact }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const handleScrollState = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 16);

      if (scrollPosition < 200) {
        setActiveSection('');
        return;
      }

      let currentId = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 140;
          if (scrollPosition >= top) {
            currentId = id;
          }
        }
      }
      setActiveSection(currentId);
    };

    handleScrollState();
    window.addEventListener('scroll', handleScrollState, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollState);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetElement = document.getElementById(href.replace('#', ''));
    if (targetElement) {
      smoothScrollTo(targetElement, 700, 84);
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        isScrolled
          ? 'bg-surface-container-lowest/90 backdrop-blur-md border-b border-outline-variant/30'
          : 'bg-surface/80 backdrop-blur-sm border-b border-outline-variant/15'
      }`}
    >
      <nav className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-gutter h-20">
        <a
          href="#"
          onClick={(e) => handleNavClick(e, '#')}
          className="font-headline-md text-[22px] font-extrabold tracking-tight text-primary hover:opacity-80 transition-opacity"
        >
          Seungjun<span className="text-secondary">.dev</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative py-1 text-[15px] font-medium transition-colors ${
                  isActive
                    ? 'text-secondary font-semibold'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-1 h-0.5 bg-secondary rounded-full transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold bg-primary text-on-primary hover:bg-secondary transition-colors duration-200 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">mail</span>
            <span>연락하기</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 -mr-2 text-primary rounded-lg hover:bg-surface-container-low transition-colors focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="메뉴 열기/닫기"
            aria-expanded={isMenuOpen}
          >
            <span className="material-symbols-outlined block">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-outline-variant/30 bg-surface-container-lowest/95 backdrop-blur-lg animate-fadeIn">
          <div className="flex flex-col px-margin-mobile py-5 gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`py-3 px-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-secondary/10 text-secondary font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onOpenContact();
              }}
              className="mt-3 py-3 px-4 rounded-lg bg-primary text-on-primary text-center text-sm font-semibold hover:bg-secondary transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">mail</span>
              <span>연락하기</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
