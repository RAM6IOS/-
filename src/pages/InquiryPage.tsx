import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ATELIER_CONTACT } from '../data/atelierData';

interface InquiryPageProps {
  initialService?: 'embroidery' | 'sewing' | 'other';
}

export function InquiryPage({ initialService = 'embroidery' }: InquiryPageProps) {
  const { t } = useLanguage();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<'embroidery' | 'sewing' | 'other'>(initialService);
  const [workType, setWorkType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [contactMethod, setContactMethod] = useState<'whatsapp' | 'phone'>('whatsapp');
  const [description, setDescription] = useState('');
  const [notes, setNotes] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    fullName: string;
    service: string;
    whatsappText: string;
  } | null>(null);

  useEffect(() => {
    setService(initialService);
  }, [initialService]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFileName(null);
      setFilePreviewUrl(null);
      return;
    }
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFilePreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedDesc = description.trim();

    if (!trimmedName || !trimmedPhone || !trimmedDesc) {
      setErrorMsg(
        t(
          'يرجى ملء جميع الحقول الإلزامية (*).',
          'Veuillez remplir tous les champs obligatoires (*).'
        )
      );
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      setErrorMsg(
        t(
          'يرجى إدخال رقم هاتف صحيح للتواصل.',
          'Veuillez saisir un numéro de téléphone valide.'
        )
      );
      return;
    }

    const serviceLabel =
      service === 'embroidery'
        ? t('طرز إلكتروني', 'Broderie électronique')
        : service === 'sewing'
          ? t('خياطة', 'Couture')
          : t('طلب آخر', 'Autre demande');

    const whatsappMessage = [
      `${t('طلب استفسار جديد — ورشة الحريم', 'Nouvelle demande — Atelier El Harem')}`,
      `${t('الاسم', 'Nom')}: ${trimmedName}`,
      `${t('الهاتف', 'Téléphone')}: ${trimmedPhone}`,
      `${t('الخدمة', 'Service')}: ${serviceLabel}`,
      workType.trim() ? `${t('نوع العمل', 'Type de travail')}: ${workType.trim()}` : '',
      quantity.trim() ? `${t('الكمية', 'Quantité')}: ${quantity.trim()}` : '',
      `${t('الوصف', 'Description')}: ${trimmedDesc}`,
      notes.trim() ? `${t('ملاحظات', 'Notes')}: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedSummary({
      fullName: trimmedName,
      service: serviceLabel,
      whatsappText: encodeURIComponent(whatsappMessage),
    });

    setFullName('');
    setPhone('');
    setWorkType('');
    setQuantity('');
    setDescription('');
    setNotes('');
    setFileName(null);
    setFilePreviewUrl(null);
  };

  return (
    <section className="py-10 sm:py-12 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Main Form Column */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-md p-6 lg:p-10 flex flex-col gap-6">
          <div className="flex flex-col gap-2 border-b border-outline-variant pb-6">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t('استمارة الاستفسار', 'Demande de renseignement')}
            </span>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {t('طلب خدمة من ورشة الحريم', 'Demander un service')}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              {t(
                'تُستخدم هذه الاستمارة لإرسال طلب استفسار فقط ولا تُعدّ تأكيداً تلقائياً للطلب.',
                'Ce formulaire sert uniquement à soumettre une demande de renseignement ; il ne confirme pas automatiquement une commande.'
              )}
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            {errorMsg && (
              <div
                role="alert"
                className="bg-error-container border border-error rounded-md p-4 flex items-center gap-3"
              >
                <span className="material-symbols-outlined text-title-lg text-on-error-container" aria-hidden="true">
                  error
                </span>
                <p className="font-body text-body-sm text-on-error-container">{errorMsg}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  {t('الاسم الكامل *', 'Nom complet *')}
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t('أدخل اسمك الكامل', 'Votre nom et prénom')}
                  className="w-full px-4 py-3 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </label>

              {/* Phone Number */}
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  {t('رقم الهاتف *', 'Numéro de téléphone *')}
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
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Requested Service */}
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  {t('الخدمة المطلوبة *', 'Service demandé *')}
                </span>
                <select
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value as 'embroidery' | 'sewing' | 'other')}
                  className="w-full px-4 py-3 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                >
                  <option value="embroidery">
                    {t('طرز إلكتروني (Broderie électronique)', 'Broderie électronique')}
                  </option>
                  <option value="sewing">{t('خياطة (Couture)', 'Couture')}</option>
                  <option value="other">{t('طلب آخر (Autre demande)', 'Autre demande')}</option>
                </select>
              </label>

              {/* Type of Work */}
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  {t('نوع العمل', 'Type de travail')}
                </span>
                <input
                  type="text"
                  value={workType}
                  onChange={(e) => setWorkType(e.target.value)}
                  placeholder={t(
                    'مثال: تطريز شعار، تفصيل، تعديل...',
                    'Ex. motif personnalisé, retouche, finition...'
                  )}
                  className="w-full px-4 py-3 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Quantity */}
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  {t('الكمية (إن وُجدت)', 'Quantité (si applicable)')}
                </span>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder={t('عدد القطع التقريبي', 'Nombre approximatif de pièces')}
                  className="w-full px-4 py-3 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md tabular-nums focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </label>

              {/* Preferred Contact Method */}
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  {t('طريقة التواصل المفضّلة', 'Moyen de contact préféré')}
                </span>
                <select
                  value={contactMethod}
                  onChange={(e) => setContactMethod(e.target.value as 'whatsapp' | 'phone')}
                  className="w-full px-4 py-3 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                >
                  <option value="whatsapp">{t('واتساب (WhatsApp)', 'WhatsApp')}</option>
                  <option value="phone">{t('مكالمة هاتفية', 'Appel téléphonique')}</option>
                </select>
              </label>
            </div>

            {/* Design Description */}
            <label className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">
                {t('وصف التصميم أو الطلب *', 'Description du modèle ou de la demande *')}
              </span>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t(
                  'اشرح تفاصيل التصميم، الأبعاد أو الألوان المطلوبة...',
                  'Décrivez votre motif, les couleurs ou les détails souhaités...'
                )}
                className="w-full px-4 py-3 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </label>

            {/* Reference Image Upload */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">
                {t('إرفاق صورة مرجعية (اختياري)', 'Image de référence (optionnel)')}
              </span>
              <label className="flex flex-col items-center justify-center gap-2 p-6 rounded-sm border border-dashed border-outline-variant bg-surface-container-low cursor-pointer hover:border-primary transition-colors duration-state-change">
                <span className="material-symbols-outlined text-headline-md text-secondary" aria-hidden="true">
                  upload_file
                </span>
                <span className="font-body text-body-sm text-on-surface-variant text-center">
                  {fileName ||
                    t(
                      'اختر صورة التصميم المرجعي (JPG, PNG)',
                      'Sélectionnez une image de référence (JPG, PNG)'
                    )}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleFileChange}
                />
              </label>

              {filePreviewUrl && (
                <div className="flex items-center justify-between gap-4 p-3 rounded-sm border border-outline-variant bg-surface-container-low">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={filePreviewUrl}
                      alt={fileName || 'Reference preview'}
                      className="w-14 h-14 object-cover rounded-sm border border-outline-variant shrink-0"
                    />
                    <span className="font-body text-body-sm text-on-surface truncate">
                      {fileName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFileName(null);
                      setFilePreviewUrl(null);
                    }}
                    className="font-label text-label-md text-primary hover:underline shrink-0 cursor-pointer"
                  >
                    {t('إزالة', 'Retirer')}
                  </button>
                </div>
              )}
            </div>

            {/* Additional Notes */}
            <label className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">
                {t('ملاحظات إضافية', 'Notes complémentaires')}
              </span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t(
                  'أي تفاصيل أو مواعيد مقترحة...',
                  'Précisions complémentaires ou disponibilités...'
                )}
                className="w-full px-4 py-3 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </label>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{t('إرسال الاستفسار', 'Envoyer la demande')}</span>
              </button>
            </div>
          </form>

          {/* Confirmation Banner */}
          {submittedSummary && (
            <div
              role="status"
              className="bg-secondary-container border border-secondary rounded-md p-5 flex flex-col gap-4"
            >
              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-title-lg text-on-secondary-container"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-1">
                  <h2 className="font-title text-title-md text-on-secondary-container">
                    {t('تم استلام استفسارك بنجاح', 'Votre demande a bien été enregistrée')}
                  </h2>
                  <p className="font-body text-body-sm text-on-secondary-container">
                    {t(
                      'سيتواصل معك فريق ورشة الحريم عبر وسيلة التواصل التي اخترتها لمراجعة التفاصيل.',
                      "L'équipe de l'Atelier El Harem vous contactera prochainement pour étudier votre projet."
                    )}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`${ATELIER_CONTACT.whatsappHref}?text=${submittedSummary.whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-tertiary text-on-tertiary font-label text-label-md hover:bg-tertiary-container transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>
                    {t('إرسال نسخة عبر واتساب', 'Envoyer aussi par WhatsApp')}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedSummary(null)}
                  className="px-4 py-2 rounded-sm border border-secondary text-on-secondary-container font-label text-label-md hover:bg-surface-container-lowest cursor-pointer"
                >
                  {t('إغلاق الإشعار', 'Fermer')}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* WhatsApp Alternative & Info Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t('تواصل أسرع', 'Contact direct')}
            </span>
            <h2 className="font-title text-title-lg text-on-surface">
              {t('هل تفضّل الإرسال عبر واتساب؟', 'Préférez-vous WhatsApp ?')}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {t(
                'يمكنك إرسال صورة التصميم أو تفاصيل طلبك مباشرة عبر واتساب الورشة.',
                'Vous pouvez envoyer votre visuel de référence et vos questions directement sur notre WhatsApp.'
              )}
            </p>
            <a
              href={ATELIER_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-tertiary text-on-tertiary font-label text-label-lg hover:bg-tertiary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>{t('تواصل عبر واتساب', 'Contacter sur WhatsApp')}</span>
            </a>
            <a
              href={ATELIER_CONTACT.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                call
              </span>
              <span dir="ltr" className="tabular-nums">
                {ATELIER_CONTACT.phoneDisplay}
              </span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
