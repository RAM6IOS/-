import { AtelierImage } from '../components/AtelierImage';
import { useLanguage } from '../context/LanguageContext';
import { ATELIER_IMAGES, type PageRoute } from '../data/atelierData';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { t } = useLanguage();

  return (
    <>
      {/* About Intro */}
      <section className="bg-surface-container-low border-b border-outline-variant py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t('من نحن', "À Propos de l'Atelier")}
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {t(
                'ورشة الحريم للطرز الإلكتروني والخياطة',
                'Atelier El Harem — Broderie Électronique & Couture'
              )}
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
              {t(
                'ورشة متخصصة في الطرز الإلكتروني والخياطة ببلدية الأربعطاش، ولاية بومرداس. نحرص في كل مشروع على التوازن بين روح الحرفية التقليدية ودقة التنفيذ الحديثة.',
                'Installé à Larbatache (Boumerdès), notre atelier réunit la broderie électronique et la couture, avec une attention constante portée aux finitions et aux détails.'
              )}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container">
              <AtelierImage
                src={ATELIER_IMAGES.workshopAtelier}
                alt={t(
                  'فضاء ورشة الحريم للطرز الإلكتروني والخياطة',
                  "Espace de travail de l'Atelier El Harem"
                )}
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship & Activities */}
      <section className="py-12 sm:py-16 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <article className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-3">
            <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
              precision_manufacturing
            </span>
            <h2 className="font-title text-title-lg text-on-surface">
              {t('نشاط الطرز الإلكتروني', 'Activité Broderie Électronique')}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {t(
                'تنفيذ النقوش والزخارف الإلكترونية بدقة في توزيع الغرز واختيار الخيوط المناسبة لطبيعة القماش.',
                'Réalisation de motifs brodés avec maîtrise de la densité des points et du choix des fils.'
              )}
            </p>
          </article>

          <article className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-3">
            <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
              content_cut
            </span>
            <h2 className="font-title text-title-lg text-on-surface">
              {t('نشاط الخياطة', 'Activité Couture')}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {t(
                'أعمال الخياطة والتشطيب المتقن مع متابعة دقيقة لمراحل التفصيل والتجهيز.',
                'Travaux de couture et de finition réalisés avec rigueur à chaque étape de confection.'
              )}
            </p>
          </article>

          <article className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-3">
            <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
              auto_awesome
            </span>
            <h2 className="font-title text-title-lg text-on-surface">
              {t('العناية بالتفاصيل', 'Soin du détail')}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {t(
                'نولي اهتماماً خاصاً بنظافة التشطيب، ثبات الغرز، والتواصل الواضح مع الزبون قبل التنفيذ.',
                "Une attention particulière à la propreté des finitions, à la tenue des points et à l'écoute de vos besoins."
              )}
            </p>
          </article>
        </div>
      </section>

      {/* Editable Team & Experience Section */}
      <section className="py-12 sm:py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container">
              <AtelierImage
                src={ATELIER_IMAGES.sewingCraft}
                alt={t('طاولة العمل داخل الورشة', "Table de travail à l'intérieur de l'atelier")}
                className="w-full h-64 sm:h-72 object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-4">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t('معلومات قابلة للتعديل', 'Section modifiable')}
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              {t('فريق الورشة ومسارها', "L'équipe et le parcours de l'atelier")}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {t(
                'هذه المساحة مخصصة لإضافة نبذة حقيقية عن فريق الورشة وتجربتها المهنية من طرف صاحب الورشة مباشرة عند الرغبة.',
                "Cet espace est réservé à la présentation réelle de l'équipe et du parcours de l'atelier, modifiable directement selon vos informations."
              )}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-container cursor-pointer transition-colors duration-state-change"
              >
                <span>{t('زيارة الورشة أو التواصل معنا', "Visiter l'atelier ou nous contacter")}</span>
                <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
