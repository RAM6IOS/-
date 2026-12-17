import { AtelierImage } from '../components/AtelierImage';
import { useLanguage } from '../context/LanguageContext';
import {
  ATELIER_CONTACT,
  ATELIER_IMAGES,
  type PageRoute,
} from '../data/atelierData';
import { usePortfolioSlots } from '../hooks/usePortfolioSlots';

interface HomePageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { lang, t } = useLanguage();
  const { homeHighlights } = usePortfolioSlots();

  return (
    <>
      {/* Hero Section */}
      <section className="bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-4 sm:gap-6">
            <div className="inline-flex items-center gap-2">
              <span className="w-6 sm:w-8 h-px bg-gold-accent" />
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                {t('الأربعطاش، بومرداس — الجزائر', 'Larbatache, Boumerdès — Algérie')}
              </span>
            </div>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {t(
                'فن التطريز ودقة الخياطة في كل تفصيل.',
                "L'art de la broderie et la précision de la couture."
              )}
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty max-w-prose">
              {t(
                'اكتشفوا خدمات الطرز الإلكتروني والخياطة، وتعرّفوا على أعمال ورشة الحريم.',
                "Découvrez nos services de broderie électronique et de couture, et explorez le savoir-faire de l'Atelier El Harem."
              )}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => onNavigate('inquiry')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{t('اطلب خدمتنا', 'Demander un service')}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-sm border border-primary text-primary bg-transparent font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer hover:bg-surface-variant transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{t('اكتشف أعمالنا', 'Découvrir nos réalisations')}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative rounded-md overflow-hidden border border-outline-variant bg-surface-container">
              <AtelierImage
                src={ATELIER_IMAGES.heroEmbroidery}
                alt={t(
                  'تفصيل طرز إلكتروني بخيوط ذهبية وعنابية في ورشة الحريم',
                  'Détail de broderie électronique avec fils dorés et bordeaux à l’Atelier El Harem'
                )}
                className="w-full h-56 sm:h-80 lg:h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Quick Contact Strip (matches Homepage__Mobile_.html) */}
      <section className="lg:hidden px-4 py-4 bg-surface border-b border-outline-variant grid grid-cols-2 gap-3">
        <a
          href={ATELIER_CONTACT.phoneHref}
          className="inline-flex items-center justify-center gap-2 px-3 py-3 rounded-sm border border-outline-variant bg-surface-container-lowest font-label text-label-md text-on-surface hover:border-primary transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
            call
          </span>
          <span>{t('اتصل الآن', 'Appeler')}</span>
        </a>
        <a
          href={ATELIER_CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-3 py-3 rounded-sm bg-tertiary text-on-tertiary font-label text-label-md hover:bg-tertiary-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            chat
          </span>
          <span>{t('واتساب', 'WhatsApp')}</span>
        </a>
      </section>

      {/* Workshop Introduction */}
      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container">
              <AtelierImage
                src={ATELIER_IMAGES.workshopAtelier}
                alt={t(
                  'فضاء ورشة الحريم للطرز الإلكتروني والخياطة',
                  "Espace de l'Atelier El Harem — broderie et couture"
                )}
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t('عن الورشة', "L'Atelier")}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {t(
                'حرفية تقليدية بلمسة إنتاج نسيجي حديث',
                'Savoir-faire artisanal et production textile moderne'
              )}
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty max-w-prose">
              {t(
                'تجمع ورشة الحريم للطرز الإلكتروني والخياطة في الأربعاء طاش بين عناية الحرفي ودقة آلات الطرز الحديثة، لنقدّم لزبائننا تنفيذاً متقناً يعكس ذوقهم الخاص.',
                "Situé à Larbatache, l'Atelier El Harem réunit l'attention du geste artisanal et la précision de la broderie électronique moderne pour réaliser vos projets sur mesure."
              )}
            </p>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span>{t('تعرّف على ورشتنا', "En savoir plus sur l'atelier")}</span>
                <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Two Core Service Pillars */}
      <section className="py-12 sm:py-16 bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t('خدماتنا الأساسية', "Nos Pôles d'Activité")}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {t(
                'الطرز الإلكتروني والخياطة تحت سقف واحد',
                'Broderie électronique et couture sur mesure'
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {/* Electronic Embroidery Card */}
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden flex flex-col h-full">
              <AtelierImage
                src={ATELIER_IMAGES.embroideryCloseup}
                alt={t('غرز الطرز الإلكتروني الدقيقة', 'Points de broderie électronique de précision')}
                className="w-full h-48 sm:h-64 object-cover border-b border-outline-variant"
              />
              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6 flex-1">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-secondary">
                      {t('القسم الأول', 'Pôle A')}
                    </span>
                    <h3 className="font-title text-title-lg text-on-surface">
                      {t('الطرز الإلكتروني', 'Broderie Électronique')}
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {t(
                      'تنفيذ نقوش وزخارف إلكترونية دقيقة انطلاقاً من نماذج الورشة أو التصاميم المرجعية التي يقدّمها الزبون، مع اهتمام خاص بتناسق الخيوط والغرز.',
                      'Réalisation de motifs brodés avec précision à partir de modèles ou de visuels fournis par le client, avec un soin particulier porté aux points et aux finitions.'
                    )}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', 'embroidery')}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-container transition-colors duration-state-change cursor-pointer"
                  >
                    <span>{t('استكشف خدمات الطرز', 'Voir les services de broderie')}</span>
                    <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </article>

            {/* Sewing Services Card */}
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden flex flex-col h-full">
              <AtelierImage
                src={ATELIER_IMAGES.sewingCraft}
                alt={t('طاولة الخياطة والأقمشة', 'Table de couture et textiles')}
                className="w-full h-48 sm:h-64 object-cover border-b border-outline-variant"
              />
              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6 flex-1">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-secondary">
                      {t('القسم الثاني', 'Pôle B')}
                    </span>
                    <h3 className="font-title text-title-lg text-on-surface">
                      {t('الخياطة والتشطيب', 'Couture & Finitions')}
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {t(
                      'خدمات خياطة وتعديل وتخصيص حسب الطلب وحسب الإمكانيات المتوفرة في الورشة، مع تشطيب نظيف يليق بكل قطعة.',
                      "Travaux de couture, personnalisation et finitions soignées selon vos besoins et les possibilités de l'atelier."
                    )}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', 'sewing')}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-container transition-colors duration-state-change cursor-pointer"
                  >
                    <span>{t('استكشف خدمات الخياطة', 'Voir les services de couture')}</span>
                    <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Selected Workshop Creations */}
      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                {t('معرض الورشة', "Sélection de l'Atelier")}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {t('مختارات من أعمال الورشة', 'Réalisations sélectionnées')}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-container transition-colors duration-state-change cursor-pointer"
            >
              <span>{t('عرض كل الأعمال', 'Voir toute la galerie')}</span>
              <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {homeHighlights.map((item) => (
              <article
                key={item.id}
                onClick={() => onNavigate('portfolio')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('portfolio');
                  }
                }}
                className="bg-surface-container-low border border-outline-variant rounded-md overflow-hidden flex flex-col cursor-pointer hover:border-primary transition-colors duration-state-change text-start focus-visible:outline-2 focus-visible:outline-primary"
              >
                {item.customImageUrl ? (
                  <img
                    src={item.customImageUrl}
                    alt={item.title[lang]}
                    className="w-full h-56 object-cover border-b border-outline-variant"
                  />
                ) : (
                  <div className="h-56 bg-surface-container flex flex-col items-center justify-center gap-2 p-6 text-center border-b border-outline-variant">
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
                <div className="p-5 flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-on-surface">{item.title[lang]}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {item.description[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How to Request a Service (3 Simple Steps) */}
      <section className="py-12 sm:py-16 bg-surface-container border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t('خطوات الطلب', 'Comment demander un service')}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {t('كيف تطلب خدمتك من ورشة الحريم؟', 'Comment soumettre votre demande ?')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-3">
              <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                edit_note
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                {t('١. أرسل تفاصيل طلبك', '1. Décrivez votre besoin')}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {t(
                  'اختر الخدمة المطلوبة وأرفق وصف التصميم أو صورة مرجعية عبر استمارة الاستفسار.',
                  'Indiquez le service souhaité et joignez une description ou une image de référence via notre formulaire.'
                )}
              </p>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-3">
              <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                forum
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                {t('٢. مراجعة وتواصل مباشر', "2. Échange avec l'atelier")}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {t(
                  'نتواصل معك عبر الهاتف أو الواتساب لمناقشة التفاصيل وتأكيد الإمكانية.',
                  'Nous vous contactons par téléphone ou WhatsApp pour étudier les détails et la faisabilité.'
                )}
              </p>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-3">
              <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                verified
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                {t('٣. التنفيذ والتسليم', '3. Réalisation soignée')}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {t(
                  'تُنفّذ القطع بعناية في ورشتنا بالأربعطاش مع متابعة حتى الاستلام.',
                  "Votre projet est réalisé avec soin dans notre atelier à Larbatache jusqu'à la remise."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact Banner */}
      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-surface-container-low border border-outline-variant rounded-md p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {t('هل لديك تصميم أو استفسار؟', 'Un projet de broderie ou de couture ?')}
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant">
                {t(
                  'تواصل معنا مباشرة عبر الهاتف أو الواتساب، أو أرسل استفسارك وسنرد عليك في أقرب وقت.',
                  'Contactez-nous par téléphone, WhatsApp ou via notre formulaire de demande de service.'
                )}
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap items-center gap-3 sm:gap-4 lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('inquiry')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{t('اطلب خدمتنا', 'Demander un service')}</span>
              </button>
              <a
                href={ATELIER_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-tertiary text-on-tertiary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-tertiary-container transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>{t('واتساب', 'WhatsApp')}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
