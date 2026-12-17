import { AtelierImage } from '../components/AtelierImage';
import { useLanguage } from '../context/LanguageContext';
import { ATELIER_IMAGES, type PageRoute } from '../data/atelierData';

interface ServicesPageProps {
  onNavigate: (page: PageRoute, hash?: string, serviceType?: 'embroidery' | 'sewing') => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const { t } = useLanguage();

  const embroideryItems = [
    {
      icon: 'precision_manufacturing',
      titleAr: 'خدمات الطرز الإلكتروني',
      titleFr: 'Broderie sur mesure',
      descAr: 'وصف قابل للتعديل يوضح مجالات الطرز المتوفرة في الورشة.',
      descFr: "Description modifiable présentant les prestations de broderie de l'atelier.",
      action: () => onNavigate('inquiry', undefined, 'embroidery'),
    },
    {
      icon: 'texture',
      titleAr: 'نماذج وعينات الطرز',
      titleFr: 'Échantillons & motifs',
      descAr: 'عرض عينات حقيقية للغرز والخيوط لمساعدة الزبون على الاختيار.',
      descFr: "Présentation d'échantillons de fils et de points pour guider votre choix.",
      action: () => onNavigate('portfolio'),
    },
    {
      icon: 'draw',
      titleAr: 'تصاميم الزبائن المرجعية',
      titleFr: 'Modèles fournis par le client',
      descAr: 'إمكانية إرسال صورة أو رسم مرجعي لدراسة تنفيذه بالطرز الإلكتروني.',
      descFr: 'Étude de faisabilité à partir de vos images ou visuels de référence.',
      action: () => onNavigate('inquiry', undefined, 'embroidery'),
    },
    {
      icon: 'photo_library',
      titleAr: 'مشاريع طرز منجزة',
      titleFr: 'Projets de broderie réalisés',
      descAr: 'نماذج منجزة في الورشة يمكن تصفحها في معرض الأعمال.',
      descFr: "Exemples réalisés à l'atelier, consultables dans notre galerie.",
      action: () => onNavigate('portfolio'),
    },
  ];

  const sewingItems = [
    {
      icon: 'content_cut',
      titleAr: 'خدمات الخياطة',
      titleFr: 'Travaux de couture',
      descAr: 'وصف قابل للتعديل يبيّن خدمات الخياطة التي توفّرها الورشة.',
      descFr: 'Description modifiable détaillant les services de couture proposés.',
      action: () => onNavigate('inquiry', undefined, 'sewing'),
    },
    {
      icon: 'tune',
      titleAr: 'التخصيص حسب التوفر',
      titleFr: 'Personnalisation sur demande',
      descAr: 'تخصيص القطع والملابس حسب الطلب ووفق ما هو متاح في الورشة.',
      descFr: "Personnalisation selon vos attentes et les capacités de l'atelier.",
      action: () => onNavigate('inquiry', undefined, 'sewing'),
    },
    {
      icon: 'checkroom',
      titleAr: 'نماذج الخياطة والتشطيب',
      titleFr: 'Exemples de finitions',
      descAr: 'عناية دقيقة بالدرزات والحواف وجودة الإغلاق النهائي للقطعة.',
      descFr: 'Attention portée aux coutures, aux ourlets et à la propreté des finitions.',
      action: () => onNavigate('portfolio'),
    },
    {
      icon: 'collections',
      titleAr: 'مشاريع الورشة المنجزة',
      titleFr: "Projets de l'atelier",
      descAr: 'عرض صور المشاريع الحقيقية المنجزة في قسم أعمالنا.',
      descFr: 'Présentation des réalisations réelles dans la galerie dédiée.',
      action: () => onNavigate('portfolio'),
    },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-3">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            {t('خدمات الورشة', 'Nos Services')}
          </span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
            {t(
              'الطرز الإلكتروني والخياطة بإتقان',
              'Broderie électronique et couture de précision'
            )}
          </h1>
          <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant max-w-prose">
            {t(
              'أوصاف الخدمات أدناه قابلة للتعديل والتحديث حسب الإمكانيات الفعلية للورشة.',
              "Les descriptions de services ci-dessous sont modifiables selon les prestations proposées par l'atelier."
            )}
          </p>
        </div>
      </section>

      {/* Category A: Electronic Embroidery */}
      <section id="embroidery" className="py-12 sm:py-16 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                {t('القسم أ', 'Catégorie A')}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {t('الطرز الإلكتروني', 'Broderie Électronique')}
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
                {t(
                  'تنفيذ خدمات الطرز الإلكتروني بدقة في الغرز وتناسق الألوان، سواء انطلاقاً من نماذج الورشة أو من التصميم المرجعي الذي يقدّمه الزبون.',
                  "Services de broderie électronique alliant régularité des points et fidélité aux motifs, à partir de modèles de l'atelier ou de visuels fournis par le client."
                )}
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container">
                <AtelierImage
                  src={ATELIER_IMAGES.embroideryCloseup}
                  alt={t('تفاصيل غرز الطرز الإلكتروني', 'Détails des points de broderie électronique')}
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {embroideryItems.map((item) => (
              <article
                key={item.titleFr}
                onClick={item.action}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    item.action();
                  }
                }}
                className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-2 cursor-pointer hover:border-primary transition-colors duration-state-change text-start focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="font-title text-title-md text-on-surface">
                  {t(item.titleAr, item.titleFr)}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {t(item.descAr, item.descFr)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Category B: Sewing */}
      <section id="sewing" className="py-12 sm:py-16 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container">
                <AtelierImage
                  src={ATELIER_IMAGES.sewingCraft}
                  alt={t('طاولة الخياطة والتفصيل', 'Table de couture et de coupe')}
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-4">
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                {t('القسم ب', 'Catégorie B')}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {t('الخياطة', 'Couture')}
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
                {t(
                  'أعمال الخياطة والتخصيص والتشطيب المتقن حسب الطلب وحسب الإمكانيات المتوفرة داخل الورشة.',
                  "Travaux de couture, personnalisation et finitions soignées selon les possibilités disponibles au sein de l'atelier."
                )}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sewingItems.map((item) => (
              <article
                key={item.titleFr}
                onClick={item.action}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    item.action();
                  }
                }}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2 cursor-pointer hover:border-primary transition-colors duration-state-change text-start focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="font-title text-title-md text-on-surface">
                  {t(item.titleAr, item.titleFr)}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {t(item.descAr, item.descFr)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-md text-on-surface">
              {t('هل تحتاج إلى استشارة حول مشروعك؟', "Besoin d'un avis pour votre projet ?")}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {t(
                'أرسل تفاصيل طلبك وسيتواصل معك فريق الورشة.',
                "Envoyez votre demande et l'atelier vous répondra rapidement."
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('inquiry')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>{t('اطلب خدمتنا', 'Demander un service')}</span>
          </button>
        </div>
      </section>
    </>
  );
}
