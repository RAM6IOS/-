import embroideryCloseupImg from '../assets/images/embroidery_closeup_1797518477553.jpg';
import heroEmbroideryImg from '../assets/images/hero_embroidery_1797518476910.jpg';
import sewingCraftImg from '../assets/images/sewing_craft_1797518478014.jpg';
import workshopAtelierImg from '../assets/images/workshop_atelier_1797518476953.jpg';

export type PageRoute = 'home' | 'services' | 'portfolio' | 'about' | 'inquiry' | 'contact';

export interface BilingualText {
  ar: string;
  fr: string;
}

export interface PortfolioSlot {
  id: string;
  category: 'embroidery' | 'sewing' | 'closeup';
  icon: 'add_a_photo' | 'zoom_in' | 'photo_library';
  badge: BilingualText;
  placeholderLabel: BilingualText;
  title: BilingualText;
  description: BilingualText;
  customImageUrl?: string;
}

export const ATELIER_CONTACT = {
  phoneDisplay: '+213 556 50 60 62',
  phoneHref: 'tel:+213556506062',
  whatsappHref: 'https://wa.me/213556506062',
  address: 'J9PC+RMM, Rue Zrouk Mahfoudh, Larbatache 35017, Algeria',
  mapsHref: 'https://maps.google.com/?q=J9PC+RMM+Larbatache+35017+Algeria',
};

export const ATELIER_IMAGES = {
  heroEmbroidery: heroEmbroideryImg,
  workshopAtelier: workshopAtelierImg,
  embroideryCloseup: embroideryCloseupImg,
  sewingCraft: sewingCraftImg,
};

export const DEFAULT_HOME_HIGHLIGHTS: PortfolioSlot[] = [
  {
    id: 'home-slot-1',
    category: 'embroidery',
    icon: 'photo_library',
    badge: { ar: 'معرض الطرز', fr: 'Broderie' },
    placeholderLabel: {
      ar: 'مساحة مخصصة لصورة حقيقية من الورشة',
      fr: "Emplacement photo réelle de l'atelier",
    },
    title: {
      ar: 'نموذج طرز إلكتروني — قابل للتعديل',
      fr: 'Projet de broderie — modifiable',
    },
    description: {
      ar: 'أضف صورة المشروع المنجز ووصفه هنا',
      fr: 'Ajoutez la photo et la description du projet réalisé',
    },
  },
  {
    id: 'home-slot-2',
    category: 'sewing',
    icon: 'photo_library',
    badge: { ar: 'معرض الخياطة', fr: 'Couture' },
    placeholderLabel: {
      ar: 'مساحة مخصصة لصورة حقيقية من الورشة',
      fr: "Emplacement photo réelle de l'atelier",
    },
    title: {
      ar: 'نموذج خياطة وتشطيب — قابل للتعديل',
      fr: 'Projet de couture — modifiable',
    },
    description: {
      ar: 'أضف صورة المشروع المنجز ووصفه هنا',
      fr: 'Ajoutez la photo et la description du projet réalisé',
    },
  },
  {
    id: 'home-slot-3',
    category: 'closeup',
    icon: 'photo_library',
    badge: { ar: 'تفاصيل عن قرب', fr: 'Détail rapproché' },
    placeholderLabel: {
      ar: 'مساحة مخصصة لصورة حقيقية من الورشة',
      fr: "Emplacement photo réelle de l'atelier",
    },
    title: {
      ar: 'لقطة قريبة للغرز — قابلة للتعديل',
      fr: 'Détail de broderie — modifiable',
    },
    description: {
      ar: 'أضف صورة تفاصيل التطريز هنا',
      fr: 'Ajoutez une photo macro des points de broderie',
    },
  },
];

export const DEFAULT_PORTFOLIO_ITEMS: PortfolioSlot[] = [
  {
    id: 'portfolio-1',
    category: 'embroidery',
    icon: 'add_a_photo',
    badge: { ar: 'معرض الطرز', fr: 'Broderie' },
    placeholderLabel: {
      ar: 'صورة حقيقية — طرز إلكتروني',
      fr: 'Photo réelle — Broderie électronique',
    },
    title: {
      ar: 'مشروع طرز منجز (قابل للتعديل)',
      fr: 'Projet de broderie réalisé (modifiable)',
    },
    description: {
      ar: 'وصف موجز لنوع القماش والتصميم المنجز.',
      fr: 'Courte description du tissu et du motif brodé.',
    },
  },
  {
    id: 'portfolio-2',
    category: 'sewing',
    icon: 'add_a_photo',
    badge: { ar: 'معرض الخياطة', fr: 'Couture' },
    placeholderLabel: {
      ar: 'صورة حقيقية — خياطة',
      fr: 'Photo réelle — Couture',
    },
    title: {
      ar: 'مشروع خياطة منجز (قابل للتعديل)',
      fr: 'Projet de couture réalisé (modifiable)',
    },
    description: {
      ar: 'وصف موجز للقطعة وتفاصيل التشطيب.',
      fr: 'Courte description de la pièce et des finitions.',
    },
  },
  {
    id: 'portfolio-3',
    category: 'closeup',
    icon: 'zoom_in',
    badge: { ar: 'تفاصيل عن قرب', fr: 'Détail rapproché' },
    placeholderLabel: {
      ar: 'صورة مقربة — تفاصيل الغرز',
      fr: 'Photo macro — Détail des points',
    },
    title: {
      ar: 'لقطة قريبة للخيوط والغرز',
      fr: 'Gros plan sur les points de broderie',
    },
    description: {
      ar: 'إبراز دقة الكثافة وتناسق الألوان في الورشة.',
      fr: "Mise en valeur de la densité et de l'harmonie des fils.",
    },
  },
  {
    id: 'portfolio-4',
    category: 'embroidery',
    icon: 'add_a_photo',
    badge: { ar: 'معرض الطرز', fr: 'Broderie' },
    placeholderLabel: {
      ar: 'صورة حقيقية — نموذج تصميم',
      fr: 'Photo réelle — Exemple de motif',
    },
    title: {
      ar: 'مثال تصميم مختلف (قابل للتعديل)',
      fr: 'Exemple de design varié (modifiable)',
    },
    description: {
      ar: 'مساحة لعرض تنوع النقوش والألوان.',
      fr: 'Espace dédié à la diversité des motifs réalisés.',
    },
  },
  {
    id: 'portfolio-5',
    category: 'sewing',
    icon: 'add_a_photo',
    badge: { ar: 'معرض الخياطة', fr: 'Couture' },
    placeholderLabel: {
      ar: 'صورة حقيقية — تشطيب',
      fr: 'Photo réelle — Finitions',
    },
    title: {
      ar: 'عمل مكتمل من الورشة',
      fr: "Réalisation complète de l'atelier",
    },
    description: {
      ar: 'أضف صورة العمل المكتمل عند توفرها.',
      fr: 'Ajoutez la photo du projet terminé.',
    },
  },
  {
    id: 'portfolio-6',
    category: 'closeup',
    icon: 'zoom_in',
    badge: { ar: 'تفاصيل عن قرب', fr: 'Détail rapproché' },
    placeholderLabel: {
      ar: 'صورة مقربة — تفاصيل النسيج',
      fr: 'Photo macro — Détail textile',
    },
    title: {
      ar: 'نموذج تطريز متقن',
      fr: 'Exemple de broderie fine',
    },
    description: {
      ar: 'لقطة توضح جودة الخيط وثبات الغرز.',
      fr: 'Vue rapprochée montrant la tenue des fils.',
    },
  },
];
