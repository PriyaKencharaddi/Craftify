import React from 'react';
import { ActiveView } from '../types';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (view: ActiveView) => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const { t } = useLanguage();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#172337] border-t border-[#2A3749] text-[#FFFFFF]">
      <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 2xl:px-14 py-10 sm:py-14 lg:py-16">
        <div className="flex flex-col gap-10 sm:gap-12">
          <div className="text-[42px] sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[0.92] tracking-[-0.05em] text-[#D7D9DE]/80 select-none">
            With love,<br />
            from Craftify.
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 text-[#FFFFFF]/90 text-[11px]">
            <span className="text-[#A3AAB5]">Made for India&apos;s artisans</span>
            <div className="flex items-center gap-4">
            <span className="text-[#878787]">{t('key_2026CraftifyCom', '© 2026 Craftify.com')}</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#2874F0] hover:text-[#FFE500] font-semibold uppercase tracking-wider cursor-pointer"
            >
              <span>{t('backToTop', 'Back to top')}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
