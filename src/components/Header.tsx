import React, { useState } from 'react';
import { MapPin, Phone, Clock, Lock, Menu, X } from 'lucide-react';
import { Lang, TranslationStrings } from '../data/translations';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  t: TranslationStrings;
  onOpenResults: () => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, onChangeLang, t, onOpenResults }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#accueil', label: t.nav_home, active: true },
    { href: '#analyses', label: t.nav_services, active: false },
    { href: '#prelevement-domicile', label: t.nav_home_collection, active: false },
    { href: '#pourquoi-nous', label: t.nav_about, active: false },
    { href: '#contact', label: t.nav_contact, active: false },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Utility Bar (Desktop & Tablet) */}
      <div className="hidden md:block bg-brand-navy text-light-on-primary py-2 px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 font-body text-[13px] leading-[19px]">
              <MapPin className="w-4 h-4 text-brand-turquoise shrink-0" aria-hidden="true" />
              <span>{t.topbar_address}</span>
            </span>
            <a
              href="tel:+21325000000"
              dir="ltr"
              className="inline-flex items-center gap-1.5 font-mono text-[14px] leading-[20px] font-medium hover:text-brand-turquoise transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-turquoise shrink-0" aria-hidden="true" />
              <span className="tabular-nums">+213 (0) 25 XX XX XX</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-body text-[13px] leading-[19px]">
              <Clock className="w-4 h-4 text-brand-turquoise shrink-0" aria-hidden="true" />
              <span>{t.topbar_hours}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant/60 px-4 md:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto h-16 md:h-[72px] lg:h-20 flex items-center justify-between gap-3 md:gap-4 lg:gap-8">
          {/* Brand Zone */}
          <a href="#accueil" className="flex items-center gap-2.5 md:gap-3 lg:gap-4 shrink-0">
            <BrandMark className="h-9 w-9 md:h-10 md:w-10 lg:h-12 lg:w-12 shrink-0" />
            <div className="flex flex-col">
              <span className="font-headline text-[15px] md:text-[18px] font-semibold leading-tight text-brand-navy tracking-tight whitespace-nowrap">
                GHERBI LAB
              </span>
              <span className="sm:hidden font-label text-[11px] font-semibold text-light-secondary whitespace-nowrap">
                {t.brand_sub_mobile}
              </span>
              <span className="hidden sm:inline font-label text-[11px] font-semibold tracking-[0.4px] text-light-secondary whitespace-nowrap">
                {t.brand_sub}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`font-label text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  item.active
                    ? 'text-brand-navy hover:text-light-secondary'
                    : 'text-light-on-surface-variant hover:text-brand-navy'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Language Switcher + Results CTA + Responsive Menu Button */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <div
              className="inline-flex items-center bg-light-surface-container-low rounded-full p-0.5 md:p-1 border border-light-outline-variant/50"
              role="group"
              aria-label="Langue"
            >
              {(['fr', 'ar', 'en'] as Lang[]).map((code) => {
                const isActive = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    aria-pressed={isActive}
                    className={`px-2 md:px-2.5 py-0.5 md:py-1 rounded-full font-label text-[11px] font-semibold uppercase tracking-[0.4px] transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-light-primary-container text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-brand-navy'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>

            {/* Tablet Results Button */}
            <button
              type="button"
              onClick={onOpenResults}
              className="hidden md:inline-flex lg:hidden items-center gap-1.5 px-4 py-2 rounded-xl bg-light-primary-container text-light-on-primary font-label text-[13px] font-semibold hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>{t.cta_results_tablet}</span>
            </button>

            {/* Desktop Results Button */}
            <button
              type="button"
              onClick={onOpenResults}
              className="hidden lg:inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-light-primary-container text-light-on-primary font-label text-[15px] font-semibold hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>{t.cta_results_short}</span>
            </button>

            {/* Mobile & Tablet Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-light-surface-container-low text-brand-navy border border-light-outline-variant/60 hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menu mobile"
            className="lg:hidden py-3 border-t border-light-surface-container-low flex flex-col md:flex-row md:flex-wrap gap-2 md:gap-6"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`font-label text-[14px] font-semibold py-1.5 whitespace-nowrap ${
                  item.active
                    ? 'text-brand-navy'
                    : 'text-light-on-surface-variant hover:text-brand-navy'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResults();
              }}
              className="md:hidden inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-secondary py-1.5 text-start cursor-pointer"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>{t.cta_results_short}</span>
            </button>
          </nav>
        )}
      </header>
    </>
  );
};
