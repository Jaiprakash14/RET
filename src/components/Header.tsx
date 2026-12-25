import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RetLogo } from './RetLogo';

interface HeaderProps {
  onOpenPlatform: () => void;
  onOpenBooking: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Header({
  onOpenPlatform,
  onOpenBooking,
  onNavigateSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Custom RET Logo Mark & Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center shrink-0"
          aria-label="RET — Revenue Engine Technology home"
        >
          <RetLogo variant="light" size="sm" inline showFullName className="hidden sm:inline-flex" />
          <RetLogo variant="light" size="sm" inline className="sm:hidden" />
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          aria-label="Primary navigation"
        >
          <a
            href="#vision"
            onClick={(e) => {
              e.preventDefault();
              handleNav('vision');
            }}
            className="hover:text-navy-900 transition-colors whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4 decoration-slate-300"
          >
            Vision
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleNav('services');
            }}
            className="hover:text-navy-900 transition-colors whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4 decoration-slate-300"
          >
            Services
          </a>
          <a
            href="#markets"
            onClick={(e) => {
              e.preventDefault();
              handleNav('markets');
            }}
            className="hover:text-navy-900 transition-colors whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4 decoration-slate-300"
          >
            Markets
          </a>
          <button
            type="button"
            onClick={onOpenPlatform}
            className="hover:text-navy-900 transition-colors whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4 decoration-slate-300 cursor-pointer"
          >
            Workspace
          </button>
        </nav>

        {/* Zone 3: 1 primary action button */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="px-4 py-2 text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Discovery
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2 -mr-2 text-slate-700 hover:text-navy-900 min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-1">
          <button
            type="button"
            onClick={() => handleNav('vision')}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700 hover:text-navy-900 min-h-[44px]"
          >
            Vision
          </button>
          <button
            type="button"
            onClick={() => handleNav('services')}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700 hover:text-navy-900 min-h-[44px]"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleNav('markets')}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700 hover:text-navy-900 min-h-[44px]"
          >
            Markets
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenPlatform();
            }}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700 hover:text-navy-900 min-h-[44px]"
          >
            Workspace
          </button>
          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 rounded-md transition-colors min-h-[44px]"
            >
              Book Discovery
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
