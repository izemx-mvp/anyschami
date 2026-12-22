import post1 from "@/assets/images/blog/post-1.jpg";
import post2 from "@/assets/images/blog/post-2.jpg";
import post3 from "@/assets/images/blog/post-3.jpg";

export const POST_CATEGORIES = ["Prévention", "Maladies chroniques", "Bilan de santé"] as const;
export type PostCategory = (typeof POST_CATEGORIES)[number];

export type ContentBlock =
  | { type: "heading"; id: string; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title: string; items: string[] };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  /** Main category, displayed on the card. */
  category: PostCategory;
  /** All topics the post belongs to, used by the category filter. */
  topics: PostCategory[];
  image: string;
  imageAlt: string;
  date: string; // ISO yyyy-mm-dd
  content: ContentBlock[];
}

export const posts: Post[] = [
  {
    slug: "hypertension-mesurer-sa-tension",
    title: "Hypertension : pourquoi mesurer sa tension régulièrement",
    excerpt:
      "L'hypertension artérielle passe souvent inaperçue. Une mesure régulière permet de la repérer tôt et d'en parler avec son médecin.",
    category: "Maladies chroniques",
    topics: ["Maladies chroniques", "Prévention"],
    image: post1,
    imageAlt: "Tensiomètre électronique et brassard posés sur un bureau de consultation",
    date: "2026-11-24",
    content: [
      {
        type: "paragraph",
        text: "La tension artérielle correspond à la pression exercée par le sang sur la paroi des artères. Elle s'exprime par deux chiffres : la pression systolique, lorsque le cœur se contracte, et la pression diastolique, lorsqu'il se relâche. Lorsque ces valeurs restent durablement trop élevées, on parle d'hypertension artérielle.",
      },
      {
        type: "heading",
        id: "une-maladie-souvent-silencieuse",
        text: "Une maladie souvent silencieuse",
      },
      {
        type: "paragraph",
        text: "L'hypertension est fréquente et, dans la grande majorité des cas, elle ne provoque aucun symptôme. On peut se sentir parfaitement bien avec une tension élevée. C'est précisément ce qui la rend importante à dépister : sans mesure, elle peut rester méconnue pendant des années.",
      },
      {
        type: "paragraph",
        text: "Or, une pression trop forte et prolongée fatigue progressivement les artères et le cœur. À long terme, elle augmente le risque de maladies cardiovasculaires, d'accident vasculaire cérébral, d'atteinte des reins ou des yeux. Repérer une hypertension tôt permet d'agir avant l'apparition de ces complications.",
      },
      {
        type: "heading",
        id: "qui-est-concerne",
        text: "Qui est concerné ?",
      },
      {
        type: "paragraph",
        text: "Tout adulte peut être concerné, mais certains facteurs augmentent le risque. Ils méritent d'être connus, car plusieurs d'entre eux peuvent être modifiés :",
      },
      {
        type: "list",
        items: [
          "l'avancée en âge et les antécédents familiaux d'hypertension ;",
          "le surpoids, en particulier au niveau du ventre ;",
          "une alimentation riche en sel et pauvre en fruits et légumes ;",
          "la sédentarité, le tabac et la consommation d'alcool ;",
          "le diabète, une maladie rénale ou certains traitements.",
        ],
      },
      {
        type: "heading",
        id: "comment-bien-mesurer",
        text: "Comment bien mesurer sa tension",
      },
      {
        type: "paragraph",
        text: "Une seule mesure ne suffit pas pour parler d'hypertension : la tension varie au cours de la journée, avec l'effort, le stress ou même l'émotion ressentie au cabinet médical. C'est pourquoi le médecin s'appuie sur plusieurs mesures, parfois complétées par des auto-mesures à domicile.",
      },
      {
        type: "paragraph",
        text: "Si l'on vous propose de mesurer votre tension chez vous, quelques règles simples rendent les résultats plus fiables :",
      },
      {
        type: "list",
        items: [
          "utilisez un tensiomètre validé, de préférence au bras, avec un brassard adapté ;",
          "installez-vous assis, au calme, le dos appuyé, et patientez quelques minutes avant la mesure ;",
          "évitez le café, le tabac et l'effort physique dans l'heure qui précède ;",
          "réalisez les mesures le matin et le soir, plusieurs jours de suite, selon les indications de votre médecin ;",
          "notez chaque résultat avec la date et l'heure, puis apportez vos relevés en consultation.",
        ],
      },
      {
        type: "heading",
        id: "apres-la-mesure",
        text: "Et après la mesure ?",
      },
      {
        type: "paragraph",
        text: "Si vos chiffres sont élevés, il ne faut ni s'inquiéter outre mesure, ni les ignorer. Le médecin interprète vos résultats en tenant compte de votre âge, de vos antécédents et des autres facteurs de risque. Il peut proposer un examen clinique, un électrocardiogramme ou des analyses biologiques pour compléter l'évaluation.",
      },
      {
        type: "paragraph",
        text: "La prise en charge repose d'abord sur l'hygiène de vie : réduire le sel, bouger davantage, limiter l'alcool, arrêter le tabac et, si nécessaire, perdre un peu de poids. Lorsqu'un traitement est prescrit, il doit être pris régulièrement et ne jamais être arrêté sans avis médical, même lorsque la tension paraît normalisée.",
      },
      {
        type: "paragraph",
        text: "Le suivi permet ensuite de vérifier que les objectifs sont atteints et que le traitement est bien toléré. C'est un travail d'équipe entre vous et votre médecin, dans la durée.",
      },
      {
        type: "callout",
        title: "À retenir",
        items: [
          "L'hypertension est souvent silencieuse : seule la mesure permet de la repérer.",
          "Le diagnostic repose sur plusieurs mesures, pas sur un chiffre isolé.",
          "L'auto-mesure à domicile, bien réalisée, est une aide précieuse pour le suivi.",
          "Ne modifiez jamais un traitement sans en parler à votre médecin.",
        ],
      },
      {
        type: "paragraph",
        text: "Vous ne connaissez pas vos chiffres de tension, ou vous souhaitez faire le point sur vos mesures ? N'hésitez pas à en parler lors d'une consultation au cabinet.",
      },
    ],
  },
  {
    slug: "diabete-type-2-suivi-regulier",
    title: "Diabète de type 2 : l'importance d'un suivi régulier",
    excerpt:
      "Vivre avec un diabète de type 2, c'est avancer pas à pas. Un suivi régulier aide à garder l'équilibre et à prévenir les complications.",
    category: "Maladies chroniques",
    topics: ["Maladies chroniques"],
    image: post2,
    imageAlt: "Lecteur de glycémie, bandelettes et autopiqueur sur un bureau de consultation",
    date: "2026-10-27",
    content: [
      {
        type: "paragraph",
        text: "Le diabète de type 2 se caractérise par un excès de sucre dans le sang, lié à une moindre efficacité de l'insuline et, progressivement, à une production insuffisante de cette hormone. Il s'installe le plus souvent lentement, sans symptôme marqué, et est fréquemment découvert lors d'une simple prise de sang.",
      },
      {
        type: "heading",
        id: "pourquoi-un-suivi",
        text: "Pourquoi un suivi régulier ?",
      },
      {
        type: "paragraph",
        text: "Le diabète est une maladie chronique : il accompagne la personne dans la durée et évolue avec le temps. Un taux de sucre durablement élevé peut, au fil des années, abîmer les petits et les gros vaisseaux sanguins. Les yeux, les reins, les nerfs, le cœur et les pieds peuvent alors être concernés.",
      },
      {
        type: "paragraph",
        text: "Le suivi régulier a deux objectifs : maintenir un bon équilibre glycémique au quotidien, et repérer le plus tôt possible d'éventuelles complications pour les prendre en charge à temps. Il permet aussi d'adapter la prise en charge à l'évolution de la maladie et à votre vie.",
      },
      {
        type: "heading",
        id: "ce-que-comprend-le-suivi",
        text: "Ce que comprend le suivi",
      },
      {
        type: "paragraph",
        text: "Le contenu et le rythme du suivi sont définis avec votre médecin, selon votre situation. Ils comprennent généralement :",
      },
      {
        type: "list",
        items: [
          "des consultations régulières pour faire le point sur vos glycémies, vos traitements et votre quotidien ;",
          "la mesure du poids, du tour de taille et de la tension artérielle ;",
          "le dosage de l'HbA1c, qui reflète l'équilibre du diabète sur les derniers mois ;",
          "un bilan lipidique et une évaluation de la fonction rénale ;",
          "l'examen attentif des pieds ;",
          "un examen des yeux et, selon les cas, un électrocardiogramme ou d'autres examens.",
        ],
      },
      {
        type: "heading",
        id: "votre-role-au-quotidien",
        text: "Votre rôle au quotidien",
      },
      {
        type: "paragraph",
        text: "Le suivi médical ne se limite pas aux consultations. Au quotidien, de nombreuses habitudes contribuent à l'équilibre du diabète. Il ne s'agit pas de tout changer du jour au lendemain, mais d'avancer progressivement, avec des objectifs réalistes :",
      },
      {
        type: "list",
        items: [
          "une alimentation variée, en limitant les produits sucrés et les boissons sucrées ;",
          "une activité physique régulière, adaptée à vos capacités, comme la marche ;",
          "la prise régulière des traitements prescrits, sans les modifier de vous-même ;",
          "l'auto-surveillance de la glycémie lorsqu'elle vous a été recommandée ;",
          "l'arrêt du tabac, qui réduit nettement le risque cardiovasculaire.",
        ],
      },
      {
        type: "paragraph",
        text: "Il est normal de rencontrer des difficultés : fatigue, découragement, contraintes familiales ou professionnelles. Ces sujets ont toute leur place en consultation. En parler permet d'ajuster la démarche à ce qui est possible pour vous.",
      },
      {
        type: "heading",
        id: "quand-consulter-sans-attendre",
        text: "Quand consulter sans attendre ?",
      },
      {
        type: "paragraph",
        text: "Certains signes justifient de consulter rapidement, sans attendre le prochain rendez-vous : des glycémies inhabituellement élevées ou basses de façon répétée, une soif intense, une plaie au pied qui ne cicatrise pas, ou tout symptôme nouveau qui vous inquiète. En cas de malaise important, il s'agit d'une urgence.",
      },
      {
        type: "callout",
        title: "À retenir",
        items: [
          "Le diabète de type 2 est souvent silencieux, d'où l'importance du suivi.",
          "Le rythme des consultations et des examens est défini avec votre médecin.",
          "L'alimentation, l'activité physique et la prise régulière du traitement se complètent.",
          "Une plaie au pied ou des glycémies anormales répétées justifient de consulter rapidement.",
        ],
      },
      {
        type: "paragraph",
        text: "Que votre diabète soit récent ou ancien, un suivi régulier vous aide à rester acteur de votre santé. Le cabinet vous accueille pour mettre en place ou poursuivre ce suivi.",
      },
    ],
  },
  {
    slug: "bilan-de-sante-annuel",
    title: "Le bilan de santé annuel : à quoi sert-il ?",
    excerpt:
      "Faire le point une fois par an, même en bonne santé, permet de repérer certains facteurs de risque et d'adapter la prévention.",
    category: "Prévention",
    topics: ["Prévention", "Bilan de santé"],
    image: post3,
    imageAlt: "Salle de consultation lumineuse avec table d’examen et échographe",
    date: "2026-09-29",
    content: [
      {
        type: "paragraph",
        text: "On consulte souvent son médecin lorsqu'un symptôme apparaît. Pourtant, faire le point sur sa santé alors que l'on se sent bien a aussi tout son intérêt. C'est le principe du bilan de santé : un moment dédié à la prévention, pour regarder où l'on en est et anticiper.",
      },
      {
        type: "heading",
        id: "pourquoi-un-bilan",
        text: "Pourquoi faire un bilan quand on va bien ?",
      },
      {
        type: "paragraph",
        text: "Plusieurs problèmes de santé fréquents, comme l'hypertension artérielle, le diabète de type 2 ou l'excès de cholestérol, peuvent évoluer longtemps sans donner de signe. Les repérer tôt permet d'agir plus simplement, souvent d'abord par des changements d'hygiène de vie.",
      },
      {
        type: "paragraph",
        text: "Le bilan est aussi l'occasion de mettre à jour son dossier médical, de vérifier ses vaccinations, de poser les questions que l'on remet à plus tard et de recevoir des conseils adaptés à son âge et à sa situation.",
      },
      {
        type: "heading",
        id: "comment-se-deroule-t-il",
        text: "Comment se déroule-t-il ?",
      },
      {
        type: "paragraph",
        text: "Le bilan commence par un échange. Le médecin s'intéresse à vos antécédents personnels et familiaux, à vos traitements, à votre mode de vie : alimentation, activité physique, sommeil, tabac, alcool, stress. Vient ensuite un examen clinique, qui comprend notamment :",
      },
      {
        type: "list",
        items: [
          "la mesure de la tension artérielle et du pouls ;",
          "le poids, la taille et le tour de taille ;",
          "l'auscultation du cœur et des poumons ;",
          "un examen adapté à votre âge, à votre sexe et à vos éventuelles plaintes.",
        ],
      },
      {
        type: "heading",
        id: "quels-examens",
        text: "Quels examens complémentaires ?",
      },
      {
        type: "paragraph",
        text: "Il n'existe pas de bilan identique pour tout le monde. Les examens sont choisis en fonction de votre âge, de vos antécédents et de vos facteurs de risque. Selon les cas, le médecin peut proposer :",
      },
      {
        type: "list",
        items: [
          "une prise de sang : glycémie, bilan lipidique, fonction rénale, numération sanguine… ;",
          "un électrocardiogramme, réalisable directement au cabinet ;",
          "une échographie, lorsqu'elle apporte une information utile ;",
          "les dépistages recommandés pour votre tranche d'âge.",
        ],
      },
      {
        type: "paragraph",
        text: "Faire beaucoup d'examens n'est pas un objectif en soi : l'intérêt est de réaliser ceux qui sont utiles pour vous, puis d'en discuter les résultats ensemble.",
      },
      {
        type: "heading",
        id: "bien-preparer",
        text: "Bien préparer son bilan",
      },
      {
        type: "paragraph",
        text: "Quelques préparatifs rendent la consultation plus efficace. Apportez vos ordonnances en cours, vos derniers résultats d'analyses et comptes rendus d'examens, ainsi que votre carnet de vaccination si vous l'avez. Notez à l'avance les questions que vous souhaitez aborder et les antécédents de santé importants dans votre famille. Si une prise de sang à jeun est prévue, la consigne vous sera précisée.",
      },
      {
        type: "heading",
        id: "et-ensuite",
        text: "Et ensuite ?",
      },
      {
        type: "paragraph",
        text: "À l'issue du bilan, le médecin vous explique les résultats et, si nécessaire, propose un suivi, des conseils ciblés ou un avis spécialisé. Lorsque tout est rassurant, le bilan reste une base de comparaison précieuse pour les années suivantes.",
      },
      {
        type: "callout",
        title: "À retenir",
        items: [
          "Le bilan de santé est un temps de prévention, utile même lorsque l'on se sent bien.",
          "Il repose sur un échange, un examen clinique et des examens choisis pour vous.",
          "Apporter ses ordonnances et anciens résultats facilite la consultation.",
          "Le bilan sert aussi de point de repère pour les années suivantes.",
        ],
      },
      {
        type: "paragraph",
        text: "Vous n'avez pas fait le point sur votre santé depuis longtemps ? Le cabinet vous accueille pour un bilan adapté à votre situation.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function sortedPosts(): Post[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function relatedPosts(slug: string, count = 2): Post[] {
  return sortedPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, count);
}

function blockText(block: ContentBlock): string {
  switch (block.type) {
    case "heading":
    case "paragraph":
      return block.text;
    case "list":
    case "callout":
      return block.items.join(" ");
  }
}

export function readingTime(post: Post): number {
  const words = post.content.map(blockText).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatPostDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y ?? 2026, (m ?? 1) - 1, d ?? 1)));
}
