import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { PortfolioSlot } from '../data/atelierData';
import { usePortfolioSlots } from '../hooks/usePortfolioSlots';

type FilterCategory = 'all' | 'embroidery' | 'sewing' | 'closeup';

export function PortfolioPage() {
  const { lang, t } = useLanguage();
  const { portfolioItems, updateSlot, resetSlot } = usePortfolioSlots();
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [editingSlot, setEditingSlot] = useState<PortfolioSlot | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDescription, setDraftDescription] = useState('');
  const [draftImageUrl, setDraftImageUrl] = useState<string | undefined>(undefined);

  const filterTabs: Array<{ id: FilterCategory; ar: string; fr: string }> = [
    { id: 'all', ar: 'الكل', fr: 'Tout' },
    { id: 'embroidery', ar: 'معرض الطرز الإلكتروني', fr: 'Galerie Broderie' },
    { id: 'sewing', ar: 'معرض الخياطة', fr: 'Galerie Couture' },
    { id: 'closeup', ar: 'تفاصيل الغرز عن قرب', fr: 'Détails de broderie' },
  ];

  const visibleItems =
    filter === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === filter);

  const openEditor = (item: PortfolioSlot) => {
    setEditingSlot(item);
    setDraftTitle(item.title[lang]);
    setDraftDescription(item.description[lang]);
    setDraftImageUrl(item.customImageUrl);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraftImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlot) return;
    updateSlot(editingSlot.id, {
      customImageUrl: draftImageUrl,
      ...(lang === 'ar'
        ? { titleAr: draftTitle, descriptionAr: draftDescription }
        : { titleFr: draftTitle, descriptionFr: draftDescription }),
    });
    setEditingSlot(null);
  };

  const handleResetSlot = () => {
    if (!editingSlot) return;
    resetSlot(editingSlot.id);
    setEditingSlot(null);
  };

  return (
    <>
      {/* Portfolio Header & Filter Tabs */}
      <section className="bg-surface-container-low border-b border-outline-variant py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t('معرض الصور', "Portfolio de l'Atelier")}
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface">
              {t('أعمالنا وإنجازات الورشة', 'Nos Réalisations')}
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant max-w-prose">
              {t(
                'جميع الإطارات أدناه مخصّصة لإدراج الصور الحقيقية لمشاريع ورشة الحريم المنجزة فعلياً، ولا تعرض أي صور مولّدة بالذكاء الاصطناعي كأعمال منجزة.',
                "Les emplacements ci-dessous sont dédiés aux photographies réelles des projets réalisés par l'Atelier El Harem."
              )}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-3" role="tablist" aria-label="Portfolio categories">
            {filterTabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary'
                  }`}
                >
                  {t(tab.ar, tab.fr)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              onClick={() => openEditor(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openEditor(item);
                }
              }}
              className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden flex flex-col cursor-pointer hover:border-primary transition-colors duration-state-change text-start focus-visible:outline-2 focus-visible:outline-primary"
            >
              {item.customImageUrl ? (
                <div className="relative h-64 border-b border-outline-variant bg-surface-container">
                  <img
                    src={item.customImageUrl}
                    alt={item.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-64 bg-surface-container flex flex-col items-center justify-center gap-2 p-6 text-center border-b border-outline-variant">
                  <span
                    className="material-symbols-outlined text-headline-lg text-secondary"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant">
                    {item.placeholderLabel[lang]}
                  </span>
                </div>
              )}

              <div className="p-6 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-secondary">
                  {item.badge[lang]}
                </span>
                <h2 className="font-title text-title-lg text-on-surface">{item.title[lang]}</h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {item.description[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Real Workshop Photo Editor Modal */}
      {editingSlot && (
        <div
          className="fixed inset-0 z-50 bg-charcoal-ink/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="slot-editor-title"
          onClick={() => setEditingSlot(null)}
        >
          <div
            className="w-full max-w-lg bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 id="slot-editor-title" className="font-title text-title-lg text-on-surface">
                {t('تخصيص صورة ومحتوى المشروع', 'Personnaliser la réalisation')}
              </h2>
              <button
                type="button"
                onClick={() => setEditingSlot(null)}
                aria-label={t('إغلاق', 'Fermer')}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant text-on-surface hover:border-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={handleSaveSlot} className="flex flex-col gap-4">
              {draftImageUrl && (
                <div className="flex flex-col gap-2">
                  <div className="rounded-sm overflow-hidden border border-outline-variant h-48 bg-surface-container">
                    <img
                      src={draftImageUrl}
                      alt={draftTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <a
                    href={draftImageUrl}
                    download={`${editingSlot.id}.jpg`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-sm border border-outline-variant text-on-surface font-label text-label-md hover:border-primary w-fit"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      download
                    </span>
                    <span>{t('حفظ الصورة محلياً', 'Enregistrer localement')}</span>
                  </a>
                </div>
              )}

              <label className="flex flex-col items-center justify-center gap-2 p-4 rounded-sm border border-dashed border-outline-variant bg-surface-container-low cursor-pointer hover:border-primary transition-colors duration-state-change">
                <span className="material-symbols-outlined text-title-lg text-secondary" aria-hidden="true">
                  add_a_photo
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  {t('اختر صورة حقيقية من الورشة', "Choisir une photo réelle de l'atelier")}
                </span>
                <input type="file" accept="image/*" className="sr-only" onChange={handlePhotoUpload} />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  {t('عنوان المشروع', 'Titre du projet')}
                </span>
                <input
                  type="text"
                  required
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  {t('وصف موجز', 'Courte description')}
                </span>
                <textarea
                  rows={3}
                  required
                  value={draftDescription}
                  onChange={(e) => setDraftDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-sm bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetSlot}
                  className="px-4 py-2.5 rounded-sm border border-outline-variant text-on-surface-variant font-label text-label-md hover:border-primary hover:text-primary cursor-pointer"
                >
                  {t('استعادة الافتراضي', 'Réinitialiser')}
                </button>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingSlot(null)}
                    className="px-4 py-2.5 rounded-sm border border-outline-variant text-on-surface font-label text-label-md hover:border-primary cursor-pointer"
                  >
                    {t('إلغاء', 'Annuler')}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-md hover:bg-primary-container cursor-pointer"
                  >
                    {t('حفظ التغييرات', 'Enregistrer')}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
