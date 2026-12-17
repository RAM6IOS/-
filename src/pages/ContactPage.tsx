import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ATELIER_CONTACT } from '../data/atelierData';

export function ContactPage() {
  const { t } = useLanguage();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [fbInfoOpen, setFbInfoOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg(
        t(
          'يرجى ملء جميع الحقول الإلزامية (*).',
          'Veuillez remplir tous les champs obligatoires (*).'
        )
      );
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      setErrorMsg(
        t(
          'يرجى إدخال رقم هاتف صحيح.',
          'Veuillez saisir un numéro de téléphone valide.'
        )
      );
      return;
    }

    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <section className="py-12 sm:py-14 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10 sm:gap-12">
        {/* Page Heading */}
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            {t('تواصل معنا', 'Contact')}
          </span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface">
            {t(
              'ورشة الحريم للطرز الإلكتروني والخياطة',
              'Atelier El Harem — Contact'
            )}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Details & Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                  location_on
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-secondary">
                    {t('العنوان', 'Adresse')}
                  </span>
                  <p className="font-body text-body-md text-on-surface">
                    {ATELIER_CONTACT.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                  call
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-secondary">
                    {t('الهاتف والواتساب', 'Téléphone & WhatsApp')}
                  </span>
                  <a
                    href={ATELIER_CONTACT.phoneHref}
                    className="font-body text-body-lg text-on-surface tabular-nums hover:text-primary"
                    dir="ltr"
                  >
                    {ATELIER_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <a
                  href={ATELIER_CONTACT.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                  <span>{t('اتصال مباشر', 'Appeler maintenant')}</span>
                </a>
                <a
                  href={ATELIER_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-tertiary text-on-tertiary font-label text-label-lg hover:bg-tertiary-container transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>{t('مراسلة عبر واتساب', 'Contacter sur WhatsApp')}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface-variant">
                    {t('تابعنا', 'Réseaux sociaux')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFbInfoOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      share
                    </span>
                    <span>Facebook</span>
                  </button>
                </div>
                {fbInfoOpen && (
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {t(
                      'ورشة الحريم للطرز الإلكتروني والخياطة — الأربعطاش، بومرداس',
                      'Atelier El Harem — Broderie Électronique & Couture, Larbatache'
                    )}
                  </p>
                )}
              </div>
            </div>

            {/* Google Maps Location Card */}
            <div className="bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-on-surface">
                  {t('موقع الورشة على خرائط Google', 'Localisation Google Maps')}
                </span>
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                  map
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                {ATELIER_CONTACT.address}
              </p>
              <a
                href={ATELIER_CONTACT.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-primary text-primary font-label text-label-md hover:bg-surface-variant transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  open_in_new
                </span>
                <span>{t('فتح الموقع في خرائط Google', 'Ouvrir dans Google Maps')}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-md p-6 lg:p-10 flex flex-col gap-6">
            <div className="flex flex-col gap-1 border-b border-outline-variant pb-4">
              <h2 className="font-headline text-headline-md text-on-surface">
                {t('أرسل رسالة للورشة', 'Envoyer un message')}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {t(
                  'لأي سؤال عام حول خدماتنا أو مواعيد العمل.',
                  'Pour toute question générale concernant nos services ou horaires.'
                )}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {errorMsg && (
                <div
                  role="alert"
                  className="bg-error-container border border-error rounded-md p-4 flex items-center gap-3"
                >
                  <span
                    className="material-symbols-outlined text-title-lg text-on-error-container"
                    aria-hidden="true"
                  >
                    error
                  </span>
                  <p className="font-body text-body-sm text-on-error-container">{errorMsg}</p>
                </div>
              )}

              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  {t('الاسم الكامل *', 'Nom complet *')}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('أدخل اسمك', 'Votre nom')}
                  className="w-full px-4 py-3 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  {t('رقم الهاتف *', 'Téléphone *')}
                </span>
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+213 5XX XX XX XX"
                  className="w-full px-4 py-3 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  {t('الرسالة *', 'Message *')}
                </span>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t('اكتب رسالتك هنا...', 'Écrivez votre message ici...')}
                  className="w-full px-4 py-3 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </label>

              <div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>{t('إرسال الرسالة', 'Envoyer le message')}</span>
                </button>
              </div>
            </form>

            {submitted && (
              <div
                role="status"
                className="bg-secondary-container border border-secondary rounded-md p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-title-lg text-on-secondary-container"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <p className="font-body text-body-sm text-on-secondary-container">
                    {t(
                      'شكراً لتواصلك، تم إرسال رسالتك بنجاح.',
                      'Merci pour votre message, nous vous répondrons rapidement.'
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  aria-label={t('إغلاق', 'Fermer')}
                  className="text-on-secondary-container hover:opacity-75 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
