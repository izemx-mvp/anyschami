import {
  Activity,
  Apple,
  Baby,
  CircleDot,
  Droplet,
  Gauge,
  ScanHeart,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

import consultationImg from "@/assets/images/services/consultation-generale.jpg";
import echographieImg from "@/assets/images/services/echographie.jpg";
import ecgImg from "@/assets/images/services/electrocardiogramme.jpg";
import nutritionImg from "@/assets/images/services/nutrition.jpg";
import diabeteImg from "@/assets/images/services/suivi-diabete.jpg";
import hypertensionImg from "@/assets/images/services/suivi-hypertension.jpg";
import grossesseImg from "@/assets/images/services/suivi-grossesse.jpg";
import hijamaImg from "@/assets/images/services/hijama.jpg";

export const SERVICE_CATEGORIES = [
  "Consultations",
  "Examens au cabinet",
  "Suivi",
  "Hijama",
] as const;
export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export interface FaqItem {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  title: string;
  short: string;
  category: ServiceCategory;
  icon: LucideIcon;
  image: string;
  /** Optional notice displayed prominently on the detail page. */
  notice?: string;
  sections: {
    enQuoiCaConsiste: string[];
    pourQui: string[];
    deroulement: string[];
    preparation: string[];
  };
  faq: FaqItem[];
}

export const services: Service[] = [
  {
    slug: "consultation-generale",
    title: "Consultation générale",
    short:
      "Un temps d'échange pour faire le point sur votre santé, examiner un symptôme et vous orienter si nécessaire.",
    category: "Consultations",
    icon: Stethoscope,
    image: consultationImg,
    sections: {
      enQuoiCaConsiste: [
        "La consultation de médecine générale est le point de départ de la plupart des démarches de santé. Elle permet d'écouter ce qui vous amène, de retracer vos antécédents et de réaliser un examen clinique adapté.",
        "À l'issue de la consultation, le médecin vous explique ce qui a été observé, répond à vos questions et propose, si besoin, des examens complémentaires, un traitement ou une orientation vers un spécialiste.",
      ],
      pourQui: [
        "Toute personne présentant un problème de santé récent ou persistant",
        "Les personnes qui souhaitent faire un bilan ou un point de prévention",
        "Les patients qui ont besoin d'un certificat médical ou d'un renouvellement d'ordonnance après examen",
        "Toute personne qui se pose une question sur sa santé et souhaite un avis médical",
      ],
      deroulement: [
        "Accueil et échange sur le motif de votre venue",
        "Questions sur vos antécédents, vos traitements en cours et votre mode de vie",
        "Examen clinique : tension artérielle, auscultation, palpation selon la situation",
        "Explications, conseils et, si nécessaire, prescription ou orientation",
      ],
      preparation: [
        "Notez vos symptômes, leur date d'apparition et vos questions",
        "Apportez vos ordonnances et la liste de vos médicaments en cours",
        "Pensez à vos derniers résultats d'analyses ou comptes rendus d'examens",
        "Munissez-vous de votre CIN et de votre carte AMO ou de mutuelle",
      ],
    },
    faq: [
      {
        q: "Faut-il prendre rendez-vous pour une consultation ?",
        a: "Il est préférable de prendre rendez-vous par téléphone ou WhatsApp afin de limiter votre temps d'attente au cabinet.",
      },
      {
        q: "Combien de temps dure une consultation ?",
        a: "La durée dépend du motif et de ce qu'il est nécessaire d'examiner. Le temps est pris pour écouter, examiner et expliquer.",
      },
      {
        q: "Que se passe-t-il si un avis spécialisé est nécessaire ?",
        a: "Le médecin vous explique pourquoi un avis spécialisé est utile et vous oriente avec un courrier résumant votre situation.",
      },
    ],
  },
  {
    slug: "echographie",
    title: "Échographie",
    short:
      "Un examen d'imagerie réalisé au cabinet, sans rayons, qui complète l'examen clinique lorsque cela est utile.",
    category: "Examens au cabinet",
    icon: ScanHeart,
    image: echographieImg,
    sections: {
      enQuoiCaConsiste: [
        "L'échographie utilise des ultrasons pour visualiser certains organes en temps réel. C'est un examen indolore, sans rayonnement ionisant, qui peut être répété si nécessaire.",
        "Réalisée au cabinet, elle peut apporter des informations complémentaires à l'examen clinique et aider à décider de la suite de la prise en charge. Selon les résultats, un examen d'imagerie spécialisé peut être proposé.",
      ],
      pourQui: [
        "Les patients pour lesquels le médecin juge un complément d'imagerie utile lors de la consultation",
        "Les personnes suivies au cabinet, lorsque l'échographie aide à la surveillance",
        "Les patientes suivies pour leur grossesse, dans le cadre du suivi au cabinet",
      ],
      deroulement: [
        "Vous êtes installé(e) confortablement sur la table d'examen",
        "Un gel est appliqué sur la peau pour faciliter le passage des ultrasons",
        "La sonde est déplacée doucement sur la zone à examiner pendant quelques minutes",
        "Le médecin vous explique ce qui a été observé et la suite éventuelle",
      ],
      preparation: [
        "Certaines échographies nécessitent d'être à jeun ou d'avoir la vessie pleine : la consigne vous est précisée lors de la prise de rendez-vous",
        "Portez des vêtements faciles à retirer sur la zone examinée",
        "Apportez vos précédents comptes rendus d'imagerie, s'il y en a",
      ],
    },
    faq: [
      {
        q: "L'échographie est-elle douloureuse ?",
        a: "Non. L'examen est indolore. Une légère pression de la sonde peut être ressentie sur certaines zones.",
      },
      {
        q: "Faut-il être à jeun ?",
        a: "Cela dépend de la zone examinée. La consigne vous est donnée au moment de la prise de rendez-vous.",
      },
    ],
  },
  {
    slug: "electrocardiogramme",
    title: "Électrocardiogramme (ECG)",
    short:
      "L'enregistrement de l'activité électrique du cœur, rapide et indolore, réalisé directement au cabinet.",
    category: "Examens au cabinet",
    icon: Activity,
    image: ecgImg,
    sections: {
      enQuoiCaConsiste: [
        "L'électrocardiogramme (ECG) enregistre l'activité électrique du cœur à l'aide d'électrodes posées sur la peau. Il renseigne notamment sur le rythme cardiaque et la conduction électrique.",
        "C'est un examen simple, rapide et sans douleur. Réalisé au cabinet, il complète l'examen clinique et, selon le résultat, peut conduire à un avis cardiologique.",
      ],
      pourQui: [
        "Les patients qui présentent des symptômes pour lesquels le médecin juge l'examen utile",
        "Les personnes suivies pour une hypertension, un diabète ou un autre facteur de risque cardiovasculaire",
        "Dans le cadre d'un bilan de santé ou de la délivrance de certains certificats médicaux",
      ],
      deroulement: [
        "Vous êtes allongé(e) au calme, le torse, les poignets et les chevilles dégagés",
        "Des électrodes autocollantes sont posées sur la peau",
        "L'enregistrement dure quelques instants : il suffit de rester immobile et de respirer normalement",
        "Le tracé est lu et commenté avec vous",
      ],
      preparation: [
        "Aucune préparation particulière n'est nécessaire",
        "Évitez si possible les crèmes ou huiles sur la peau le jour de l'examen",
        "Apportez vos anciens ECG ou comptes rendus cardiologiques pour comparaison",
      ],
    },
    faq: [
      {
        q: "Combien de temps dure un ECG ?",
        a: "L'installation et l'enregistrement prennent quelques minutes seulement.",
      },
      {
        q: "Un ECG normal suffit-il à tout écarter ?",
        a: "L'ECG donne une information à un moment donné. Il s'interprète toujours avec l'examen clinique et votre histoire médicale.",
      },
    ],
  },
  {
    slug: "nutrition",
    title: "Nutrition & surpoids",
    short:
      "Un accompagnement progressif pour faire le point sur l'alimentation, l'activité physique et le poids.",
    category: "Suivi",
    icon: Apple,
    image: nutritionImg,
    sections: {
      enQuoiCaConsiste: [
        "La consultation de nutrition permet de faire le point sur vos habitudes alimentaires, votre activité physique et votre histoire de poids, sans jugement.",
        "L'objectif est de définir ensemble des changements réalistes et progressifs, adaptés à votre quotidien et à votre état de santé, puis de les suivre dans le temps. Un bilan biologique peut être proposé lorsque cela est utile.",
      ],
      pourQui: [
        "Les personnes qui souhaitent être accompagnées dans la gestion de leur poids",
        "Les patients pour qui l'alimentation fait partie du suivi d'une maladie chronique (diabète, hypertension, cholestérol)",
        "Toute personne qui veut mieux comprendre son équilibre alimentaire",
      ],
      deroulement: [
        "Échange sur vos habitudes, vos contraintes et vos attentes",
        "Mesures : poids, taille, tour de taille et tension artérielle",
        "Définition d'objectifs simples et atteignables",
        "Consultations de suivi régulières pour ajuster la démarche",
      ],
      preparation: [
        "Si vous le pouvez, notez ce que vous mangez et buvez pendant quelques jours avant la consultation",
        "Apportez vos analyses de sang récentes, s'il y en a",
        "Pensez à la liste de vos traitements en cours",
      ],
    },
    faq: [
      {
        q: "S'agit-il d'un régime ?",
        a: "Non, il ne s'agit pas d'un régime standard. La démarche repose sur des changements progressifs, construits avec vous et adaptés à votre situation.",
      },
      {
        q: "À quel rythme se font les consultations de suivi ?",
        a: "Le rythme est défini ensemble lors de la première consultation, selon vos objectifs et votre état de santé.",
      },
    ],
  },
  {
    slug: "suivi-diabete",
    title: "Suivi du diabète",
    short:
      "Un suivi régulier pour surveiller l'équilibre glycémique, adapter la prise en charge et prévenir les complications.",
    category: "Suivi",
    icon: Droplet,
    image: diabeteImg,
    sections: {
      enQuoiCaConsiste: [
        "Le diabète est une maladie chronique qui nécessite un suivi dans la durée. Les consultations régulières permettent de faire le point sur l'équilibre glycémique, les traitements et le mode de vie.",
        "Le suivi comprend aussi la surveillance des organes qui peuvent être concernés à long terme : cœur, reins, yeux, pieds et nerfs. Le médecin coordonne, si besoin, les avis spécialisés.",
      ],
      pourQui: [
        "Les personnes vivant avec un diabète de type 2 ou de type 1",
        "Les personnes chez qui une glycémie élevée a été découverte lors d'une analyse",
        "Les patients présentant des facteurs de risque et souhaitant un dépistage",
      ],
      deroulement: [
        "Point sur vos glycémies, vos traitements et votre quotidien",
        "Mesure du poids, de la tension artérielle et examen des pieds",
        "Lecture des analyses (HbA1c, bilan lipidique, fonction rénale…)",
        "Planification des prochains contrôles et des examens de dépistage recommandés",
      ],
      preparation: [
        "Apportez votre carnet ou lecteur de glycémie",
        "Pensez à vos dernières analyses biologiques et à vos ordonnances",
        "Notez les questions ou difficultés rencontrées depuis la dernière consultation",
      ],
    },
    faq: [
      {
        q: "À quelle fréquence faut-il consulter ?",
        a: "Le rythme dépend de votre situation et de l'équilibre du diabète. Il est fixé avec le médecin et ajusté au fil du suivi.",
      },
      {
        q: "Quelles analyses sont utiles pour le suivi ?",
        a: "L'HbA1c est l'analyse de référence pour l'équilibre glycémique. D'autres examens sont prescrits selon votre situation.",
      },
      {
        q: "Puis-je modifier mon traitement seul(e) ?",
        a: "Non. Toute modification de traitement doit être discutée avec votre médecin.",
      },
    ],
  },
  {
    slug: "suivi-hypertension",
    title: "Suivi de l'hypertension",
    short:
      "Mesurer, comprendre et suivre la tension artérielle pour protéger le cœur, le cerveau et les reins.",
    category: "Suivi",
    icon: Gauge,
    image: hypertensionImg,
    sections: {
      enQuoiCaConsiste: [
        "L'hypertension artérielle est souvent silencieuse. Son suivi repose sur des mesures régulières de la tension, une évaluation des autres facteurs de risque cardiovasculaire et, si nécessaire, un traitement adapté.",
        "Les consultations de suivi permettent de vérifier l'efficacité et la bonne tolérance du traitement, et d'accompagner les changements d'hygiène de vie.",
      ],
      pourQui: [
        "Les personnes chez qui une tension élevée a été mesurée",
        "Les patients déjà traités pour une hypertension",
        "Les personnes présentant des facteurs de risque : diabète, surpoids, tabac, antécédents familiaux",
      ],
      deroulement: [
        "Mesure de la tension artérielle au calme, parfois aux deux bras",
        "Échange sur vos auto-mesures, vos traitements et leur tolérance",
        "Examen clinique et, selon la situation, électrocardiogramme au cabinet",
        "Prescription des analyses utiles et planification du suivi",
      ],
      preparation: [
        "Si vous mesurez votre tension à domicile, apportez vos relevés",
        "Apportez vos ordonnances et vos derniers résultats d'analyses",
        "Évitez le café et le tabac dans l'heure qui précède la consultation",
      ],
    },
    faq: [
      {
        q: "Une seule mesure élevée suffit-elle pour parler d'hypertension ?",
        a: "Non. Le diagnostic repose sur plusieurs mesures, parfois complétées par des auto-mesures à domicile.",
      },
      {
        q: "Faut-il un tensiomètre à la maison ?",
        a: "L'auto-mesure est souvent utile pour le suivi. Le médecin peut vous conseiller sur la méthode et le type d'appareil.",
      },
    ],
  },
  {
    slug: "suivi-grossesse",
    title: "Suivi de grossesse",
    short:
      "Un accompagnement attentif tout au long de la grossesse, en lien avec les autres professionnels si besoin.",
    category: "Suivi",
    icon: Baby,
    image: grossesseImg,
    sections: {
      enQuoiCaConsiste: [
        "Le suivi de grossesse comprend des consultations régulières pour surveiller la santé de la future maman et le bon déroulement de la grossesse.",
        "Il inclut l'examen clinique, la prescription des analyses et échographies recommandées, des conseils pratiques et, si la situation le demande, une orientation vers un gynécologue-obstétricien.",
      ],
      pourQui: [
        "Les femmes enceintes, dès le début de la grossesse",
        "Les femmes qui ont un projet de grossesse et souhaitent une consultation préconceptionnelle",
      ],
      deroulement: [
        "Échange sur votre état de santé, vos antécédents et le déroulement de la grossesse",
        "Mesure du poids et de la tension artérielle, examen clinique",
        "Lecture des analyses et prescription des examens de suivi",
        "Conseils et réponses à vos questions, planification du prochain rendez-vous",
      ],
      preparation: [
        "Apportez votre carnet de grossesse",
        "Pensez à vos derniers résultats d'analyses et comptes rendus d'échographie",
        "Notez vos questions entre deux consultations",
      ],
    },
    faq: [
      {
        q: "Quand faut-il commencer le suivi ?",
        a: "Il est conseillé de consulter dès que la grossesse est connue, afin d'organiser le suivi et les premiers examens.",
      },
      {
        q: "Le suivi se fait-il uniquement au cabinet ?",
        a: "Le suivi est organisé en lien avec les autres professionnels de santé lorsque cela est nécessaire, notamment le gynécologue-obstétricien.",
      },
    ],
  },
  {
    slug: "hijama",
    title: "Hijama",
    short:
      "Une pratique réalisée en cadre médical, après consultation, avec du matériel stérile à usage unique.",
    category: "Hijama",
    icon: CircleDot,
    image: hijamaImg,
    notice:
      "La hijama est réalisée en cadre médical, uniquement après une consultation médicale, avec du matériel stérile à usage unique. Elle ne remplace en aucun cas un traitement médical.",
    sections: {
      enQuoiCaConsiste: [
        "La hijama est une pratique traditionnelle qui consiste à appliquer des ventouses sur la peau. Au cabinet, elle est réalisée dans un cadre médical, avec des règles d'hygiène strictes et du matériel stérile à usage unique.",
        "Elle est toujours précédée d'une consultation médicale, afin de vérifier qu'elle peut être réalisée en sécurité. Elle ne remplace pas un traitement médical et ne doit jamais conduire à interrompre un traitement en cours.",
      ],
      pourQui: [
        "Les adultes qui en font la demande, après une consultation médicale préalable",
        "Elle peut être déconseillée dans certaines situations (grossesse, troubles de la coagulation, traitement anticoagulant, anémie, certaines maladies chroniques) : c'est le rôle de la consultation de le vérifier",
      ],
      deroulement: [
        "Consultation médicale préalable : antécédents, traitements, examen clinique",
        "Explication de la séance et recueil de votre accord",
        "Réalisation dans des conditions d'hygiène strictes, avec du matériel stérile à usage unique",
        "Soins locaux et conseils pour les heures qui suivent",
      ],
      preparation: [
        "Signalez tous vos traitements, en particulier les anticoagulants ou antiagrégants",
        "Prenez un repas léger quelques heures avant la séance",
        "Prévoyez des vêtements amples et confortables",
      ],
    },
    faq: [
      {
        q: "Pourquoi une consultation est-elle nécessaire avant la hijama ?",
        a: "La consultation permet de vérifier vos antécédents et vos traitements, et d'écarter les situations où la pratique n'est pas recommandée.",
      },
      {
        q: "La hijama peut-elle remplacer mon traitement ?",
        a: "Non. La hijama ne remplace aucun traitement médical. Ne modifiez ni n'arrêtez jamais un traitement sans avis médical.",
      },
      {
        q: "Le matériel est-il réutilisé ?",
        a: "Non. Tout le matériel en contact avec la peau est stérile et à usage unique.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function relatedServices(slug: string, count = 3): Service[] {
  const current = getService(slug);
  if (!current) return services.slice(0, count);
  const same = services.filter((s) => s.slug !== slug && s.category === current.category);
  const others = services.filter((s) => s.slug !== slug && s.category !== current.category);
  return [...same, ...others].slice(0, count);
}
