import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { PageRoute } from '../data/atelierData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: PageRoute; ar: string; fr: string }> = [
    { id: 'home', ar: 'الرئيسية', fr: 'Accueil' },
    { id: 'services', ar: 'خدماتنا', fr: 'Nos Services' },
    { id: 'portfolio', ar: 'أعمالنا', fr: 'Nos Réalisations' },
    { id: 'about', ar: 'من نحن', fr: 'À Propos' },
    { id: 'contact', ar: 'اتصل بنا', fr: 'Contact' },
  ];

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Typographic Brand Mark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex flex-col items-start gap-0.5 shrink-0 text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
        >
          <span className="font-title text-title-md sm:text-title-lg text-primary font-bold tracking-tight whitespace-nowrap shrink-0">
            {t('ورشة الحريم', 'ATELIER EL HAREM')}
          </span>
          <span className="font-label text-label-md text-secondary whitespace-nowrap shrink-0">
            <span className="sm:hidden">{t('طرز إلكتروني وخياطة', 'Broderie & Couture')}</span>
            <span className="hidden sm:inline">{t('للطرز الإلكتروني والخياطة', 'Broderie Électronique & Couture')}</span>
          </span>
        </button>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary rounded-sm ${
                  isActive
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-on-surface-variant hover:text-primary pb-1 border-b-2 border-transparent'
                }`}
              >
                {t(item.ar, item.fr)}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-low p-0.5 sm:p-1"
            role="group"
            aria-label={t('تبديل اللغة', 'Sélecteur de langue')}
          >
            <button
              type="button"
              onClick={() => setLang('ar')}
              aria-pressed={lang === 'ar'}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary ${
                lang === 'ar'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="sm:hidden">ع</span>
              <span className="hidden sm:inline">العربية</span>
            </button>
            <button
              type="button"
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary ${
                lang === 'fr'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              FR
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('inquiry')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>{t('اطلب خدمتنا', 'Demander un service')}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={t('فتح أو إغلاق القائمة', 'Ouvrir ou fermer le menu')}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface cursor-pointer hover:border-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          className="lg:hidden bg-surface-container-low border-t border-outline-variant px-4 py-4 flex flex-col gap-2"
          aria-label="Mobile Navigation"
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`text-start font-label text-label-lg py-2 px-2 rounded-sm cursor-pointer transition-colors duration-state-change ${
                  isActive ? 'text-primary font-bold bg-surface-container' : 'text-on-surface hover:text-primary'
                }`}
              >
                {t(item.ar, item.fr)}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleLinkClick('inquiry')}
            className={`text-start font-label text-label-lg py-2 px-2 rounded-sm cursor-pointer transition-colors duration-state-change ${
              currentPage === 'inquiry' ? 'text-primary font-bold bg-surface-container' : 'text-primary hover:bg-surface-container'
            }`}
          >
            {t('طلب خدمة', 'Demander un service')}
          </button>
        </nav>
      )}
    </header>
  );
}
