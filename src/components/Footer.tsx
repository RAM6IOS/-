import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ATELIER_CONTACT, type PageRoute } from '../data/atelierData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const [fbNoticeOpen, setFbNoticeOpen] = useState(false);

  return (
    <footer className="bg-inverse-surface text-inverse-on-surface border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-3">
          <span className="font-title text-title-lg text-inverse-on-surface font-bold">
            {t('ورشة الحريم للطرز الإلكتروني والخياطة', 'Atelier El Harem')}
          </span>
          <p className="font-body text-body-sm text-inverse-on-surface opacity-80">
            {t(
              'ورشة متخصصة في الطرز الإلكتروني والخياطة — الأربعطاش، بومرداس.',
              'Atelier de broderie électronique et de couture — Larbatache, Boumerdès.'
            )}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md text-gold-accent uppercase tracking-wider">
            {t('روابط سريعة', 'Navigation')}
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="font-body text-body-sm hover:underline cursor-pointer whitespace-nowrap"
            >
              {t('خدماتنا', 'Nos Services')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="font-body text-body-sm hover:underline cursor-pointer whitespace-nowrap"
            >
              {t('أعمالنا', 'Nos Réalisations')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('inquiry')}
              className="font-body text-body-sm hover:underline cursor-pointer whitespace-nowrap"
            >
              {t('طلب خدمة', 'Demander un service')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="font-body text-body-sm hover:underline cursor-pointer whitespace-nowrap"
            >
              {t('من نحن', 'À Propos')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="font-body text-body-sm hover:underline cursor-pointer whitespace-nowrap"
            >
              {t('اتصل بنا', 'Contact')}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md text-gold-accent uppercase tracking-wider">
            {t('معلومات التواصل', 'Coordonnées')}
          </span>
          <p className="font-body text-body-sm">{ATELIER_CONTACT.address}</p>
          <a
            href={ATELIER_CONTACT.phoneHref}
            className="font-body text-body-sm tabular-nums hover:underline w-fit"
            dir="ltr"
          >
            {ATELIER_CONTACT.phoneDisplay}
          </a>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href={ATELIER_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-gold-accent hover:underline whitespace-nowrap"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setFbNoticeOpen((prev) => !prev)}
              className="font-label text-label-md text-gold-accent hover:underline cursor-pointer whitespace-nowrap"
            >
              Facebook
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="sm:hidden font-label text-label-md text-gold-accent hover:underline cursor-pointer whitespace-nowrap"
            >
              {t('الموقع والخريطة', 'Carte & Contact')}
            </button>
          </div>
          {fbNoticeOpen && (
            <p className="font-body text-body-sm text-inverse-on-surface/85 pt-1">
              {t(
                'صفحة فيسبوك الرسمية: ورشة الحريم للطرز الإلكتروني والخياطة — الأربعطاش',
                'Page Facebook officielle : Atelier El Harem — Larbatache'
              )}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
