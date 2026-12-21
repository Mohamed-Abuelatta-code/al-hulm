import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#identity', label: 'الرؤية' },
  { href: '#universities', label: 'الجامعات' },
  { href: '#campaigns', label: 'الحملات' },
  { href: '#roadmap', label: 'خارطة 90 يوماً' },
  { href: '#summit', label: 'الملتقى' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9F7]/95 backdrop-blur-sm border-b border-[#DCE2DF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-[#11222C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          الحُلْم
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3E505B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#165B43] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#165B43]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#join"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#165B43] hover:bg-[#104633] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            انضم كسفير
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#11222C] border border-[#DCE2DF] bg-white hover:bg-[#EFF2F0] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#DCE2DF] bg-white px-6 py-4">
          <nav className="flex flex-col divide-y divide-[#EFF2F0]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-[#11222C] hover:text-[#165B43] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#join"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center py-3 px-4 text-sm font-semibold text-white bg-[#165B43] hover:bg-[#104633] transition-colors"
            >
              انضم كسفير
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
