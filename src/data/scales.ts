export interface ScaleOption {
  value: number;
  label: string;
  shortLabel?: string;
}

export interface SwdsqItem {
  id: 'q1' | 'q2' | 'q3' | 'q4';
  code: string;
  question: string;
  originalEn: string;
  clinicalNote?: string;
  lowRiskCoeff: number;
  highRiskCoeff: number;
  options: ScaleOption[];
}

/**
 * Shift Work Disorder Screening Questionnaire (SWDSQ)
 * Barger LK, Ogeil RP, Drake CL, O'Brien CS, Ng KT, Rajaratnam SMW.
 * Validation of a questionnaire to screen for shift work disorder.
 * SLEEP. 2012;35(12):1693-1703. Table 4 (Fisher's classification function coefficients).
 */
export const SWDSQ_CONSTANTS = {
  lowRisk: -5.189,
  highRisk: -8.859,
} as const;

export const SWDSQ_ITEMS: SwdsqItem[] = [
  {
    id: 'q1',
    code: 'Q1 (Item 11)',
    question:
      'Au cours du dernier mois, pendant que vous travailliez en horaires postés, avez-vous eu un problème de réveil trop précoce sans pouvoir vous rendormir ?',
    originalEn:
      'In the past month, while working non-standard shifts, did you have a problem with waking up too early and not being able to get back to sleep?',
    lowRiskCoeff: 1.576,
    highRiskCoeff: 2.24,
    options: [
      { value: 1, label: 'Aucun problème', shortLabel: 'Aucun' },
      { value: 2, label: 'Problème mineur', shortLabel: 'Mineur' },
      { value: 3, label: 'Problème considérable', shortLabel: 'Considérable' },
      { value: 4, label: 'Problème sérieux', shortLabel: 'Sérieux' },
    ],
  },
  {
    id: 'q2',
    code: 'Q2 (Item 13)',
    question:
      'Au cours du dernier mois, pendant que vous travailliez en horaires postés, votre sensation de bien-être pendant le temps où vous étiez éveillé(e) était :',
    originalEn:
      'In the past month, while working non-standard shifts, your sense of well-being during the time you were awake was:',
    lowRiskCoeff: 1.305,
    highRiskCoeff: 2.406,
    options: [
      { value: 1, label: 'Normale', shortLabel: 'Normale' },
      { value: 2, label: 'Quelque peu diminuée', shortLabel: 'Un peu diminuée' },
      { value: 3, label: 'Diminuée', shortLabel: 'Diminuée' },
      { value: 4, label: 'Très diminuée', shortLabel: 'Très diminuée' },
    ],
  },
  {
    id: 'q3',
    code: 'Q3 (Item 15)',
    question:
      'Au cours du dernier mois, quelle était votre probabilité de vous assoupir au travail ?',
    originalEn:
      'In the past month, how likely were you to doze off at work?',
    lowRiskCoeff: 1.204,
    highRiskCoeff: 1.615,
    options: [
      { value: 1, label: 'Pas du tout probable', shortLabel: 'Nulle' },
      { value: 2, label: 'Légère probabilité', shortLabel: 'Légère' },
      { value: 3, label: 'Probabilité modérée', shortLabel: 'Modérée' },
      { value: 4, label: 'Forte probabilité', shortLabel: 'Forte' },
    ],
  },
  {
    id: 'q4',
    code: 'Q4 (Item 26)',
    question:
      'Au cours du dernier mois, quelle était votre probabilité de vous assoupir au volant après au moins deux jours de repos ?',
    originalEn:
      'In the past month, how likely were you to doze off while driving after at least two days off from work?',
    clinicalNote:
      'Item discriminant : une somnolence absente après 2 jours de repos renforce la spécificité d’un trouble lié au travail posté plutôt qu’une hypersomnolence autonome.',
    lowRiskCoeff: 0.949,
    highRiskCoeff: 0.412,
    options: [
      { value: 1, label: 'Pas du tout probable', shortLabel: 'Nulle' },
      { value: 2, label: 'Légère probabilité', shortLabel: 'Légère' },
      { value: 3, label: 'Probabilité modérée', shortLabel: 'Modérée' },
      { value: 4, label: 'Forte probabilité', shortLabel: 'Forte' },
    ],
  },
];

/**
 * ÉCHELLE DE SOMNOLENCE D'EPWORTH
 * Johns M.W. A new method for measuring daytime sleepiness : The Epworth Sleepiness Scale, Sleep, 14 ; 540-545, 1991.
 * Texte intégral conforme au formulaire officiel français fourni.
 */
export interface EpworthItem {
  id: string;
  situation: string;
}

export const EPWORTH_OPTIONS: ScaleOption[] = [
  { value: 0, label: "Jamais d'assoupissement", shortLabel: 'Jamais' },
  { value: 1, label: "Faible chance d'assoupissement", shortLabel: 'Faible' },
  { value: 2, label: "Chance moyenne d'assoupissement", shortLabel: 'Moyenne' },
  { value: 3, label: "Forte chance d'assoupissement", shortLabel: 'Forte' },
];

export const EPWORTH_ITEMS: EpworthItem[] = [
  { id: 'e1', situation: 'Assis en train de lire.' },
  { id: 'e2', situation: 'En regardant la télévision.' },
  { id: 'e3', situation: 'Assis inactif dans un lieu public (cinéma, théâtre, réunions, ...).' },
  {
    id: 'e4',
    situation:
      "Passager d'une voiture ou d'un transport en commun roulant depuis plus d'une heure sans interruption.",
  },
  { id: 'e5', situation: "Allongé dans l'après-midi lorsque les circonstances le permettent." },
  { id: 'e6', situation: "Assis en train de parler avec quelqu'un." },
  { id: 'e7', situation: 'Assis au calme après un déjeuner sans alcool.' },
  {
    id: 'e8',
    situation:
      'Dans une voiture immobilisée quelques minutes, à un feu rouge ou dans un embouteillage.',
  },
];

/**
 * Index de Sévérité de l'Insomnie (ISI) — Morin C.M., 1993 ; Bastien, Vallières & Morin, 2001
 * Formulations officielles validées en français.
 */
export interface IsiItem {
  id: string;
  numberLabel: string;
  groupHeader?: string;
  label: string;
  anchors: [string, string, string, string, string];
}

export const ISI_ITEMS: IsiItem[] = [
  {
    id: 'i1',
    numberLabel: '1a.',
    groupHeader:
      '1. Veuillez estimer la SÉVÉRITÉ actuelle (dernier mois) de vos difficultés de sommeil :',
    label: "Difficultés à s'endormir",
    anchors: ['Aucune', 'Légère', 'Moyenne', 'Très importante', 'Extrême'],
  },
  {
    id: 'i2',
    numberLabel: '1b.',
    label: 'Difficultés à rester endormi(e)',
    anchors: ['Aucune', 'Légère', 'Moyenne', 'Très importante', 'Extrême'],
  },
  {
    id: 'i3',
    numberLabel: '1c.',
    label: 'Problèmes de réveils trop tôt le matin',
    anchors: ['Aucun', 'Léger', 'Moyen', 'Très important', 'Extrême'],
  },
  {
    id: 'i4',
    numberLabel: '2.',
    label: "Jusqu'à quel point êtes-vous SATISFAIT(E)/INSATISFAIT(E) de votre sommeil actuel ?",
    anchors: [
      'Très satisfait(e)',
      'Satisfait(e)',
      'Moyennement',
      'Insatisfait(e)',
      'Très insatisfait(e)',
    ],
  },
  {
    id: 'i5',
    numberLabel: '3.',
    label:
      "Jusqu'à quel point considérez-vous que vos difficultés de sommeil PERTURBENT votre fonctionnement quotidien (p. ex., fatigue, concentration, mémoire, humeur) ?",
    anchors: ['Aucunement', 'Un peu', 'Moyennement', 'Beaucoup', 'Énormément'],
  },
  {
    id: 'i6',
    numberLabel: '4.',
    label:
      'À quel point considérez-vous que vos difficultés de sommeil sont APPARENTES pour les autres en termes de détérioration de la qualité de votre vie ?',
    anchors: ['Aucunement', 'Un peu', 'Moyennement', 'Beaucoup', 'Énormément'],
  },
  {
    id: 'i7',
    numberLabel: '5.',
    label:
      "Jusqu'à quel point êtes-vous INQUIET(ÈTE)/préoccupé(e) à propos de vos difficultés de sommeil ?",
    anchors: ['Aucunement', 'Un peu', 'Moyennement', 'Beaucoup', 'Énormément'],
  },
];

/**
 * Stanford Sleepiness Scale (SSS) — Hoddes et al., 1973
 */
export interface StanfordLevel {
  score: number;
  statementFr: string;
  statementEn: string;
  alert: 'normal' | 'caution' | 'high';
}

export const STANFORD_LEVELS: StanfordLevel[] = [
  {
    score: 1,
    statementFr: 'Actif, plein de vitalité, alerte, parfaitement éveillé',
    statementEn: 'Feeling active, vital, alert, or wide awake',
    alert: 'normal',
  },
  {
    score: 2,
    statementFr: 'Fonctionnel à un bon niveau, mais pas au maximum ; capable de se concentrer',
    statementEn: 'Functioning at high levels, but not at peak; able to concentrate',
    alert: 'normal',
  },
  {
    score: 3,
    statementFr: 'Éveillé mais détendu ; réactif mais pas pleinement alerte',
    statementEn: 'Awake, but relaxed; responsive but not fully alert',
    alert: 'normal',
  },
  {
    score: 4,
    statementFr: 'Un peu ralenti, sensation de baisse de régime',
    statementEn: 'Somewhat foggy, let down',
    alert: 'caution',
  },
  {
    score: 5,
    statementFr: 'Ralenti ; commence à perdre l’intérêt pour rester éveillé ; somnolent',
    statementEn: 'Foggy; losing interest in remaining awake; slowed down',
    alert: 'high',
  },
  {
    score: 6,
    statementFr: 'Somnolent, préférerait s’allonger ; lutte contre le sommeil ; esprit confus',
    statementEn: 'Sleepy, woozy, fighting sleep; prefer to lie down',
    alert: 'high',
  },
  {
    score: 7,
    statementFr: 'Ne lutte plus contre le sommeil, endormissement imminent ; pensées proches du rêve',
    statementEn: 'No longer fighting sleep, sleep onset soon; having dream-like thoughts',
    alert: 'high',
  },
];

export const STANFORD_TIMING_OPTIONS = [
  'Début de poste',
  'Milieu de poste de nuit (2h–5h)',
  'Fin de poste',
  'Trajet domicile-travail',
  'Pendant la consultation',
] as const;

export const SHIFT_TYPES = [
  'Travail de nuit fixe',
  'Postes rotatifs 3×8',
  'Postes alternants 2×8 (matin < 6h)',
  'Postes longs 12h (jour / nuit)',
  'Horaires décalés / astreintes',
] as const;

export const SYMPTOM_DURATIONS = [
  '< 1 mois',
  '1 à 3 mois',
  '≥ 3 mois (critère ICSD-3)',
  '> 1 an',
] as const;

export type FollowUpCategory = 'confirmation' | 'differentiel' | 'prise_en_charge';

export interface FollowUpCategoryMeta {
  id: FollowUpCategory;
  title: string;
  subtitle: string;
}

export const FOLLOW_UP_CATEGORIES: FollowUpCategoryMeta[] = [
  {
    id: 'confirmation',
    title: 'A. Confirmation objective du diagnostic (critères ICSD-3)',
    subtitle:
      'Le dépistage par questionnaires ne suffit pas : le diagnostic de trouble du travail posté exige d’objectiver la réduction du temps de sommeil et la désynchronisation sur les postes travaillés comparés aux jours de repos.',
  },
  {
    id: 'differentiel',
    title: 'B. Diagnostics différentiels & comorbidités à éliminer',
    subtitle:
      'Le TTP est un diagnostic d’élimination : une somnolence qui persiste les jours de repos ou un score d’Epworth élevé impose de rechercher une pathologie du sommeil associée.',
  },
  {
    id: 'prise_en_charge',
    title: 'C. Prise en charge chronobiologique, thérapeutique & professionnelle',
    subtitle:
      'Mesures pratiques pour réduire la dette de sommeil, limiter le risque accidentel au poste ou au volant, et adapter l’organisation du travail.',
  },
];

export interface FollowUpOption {
  id: string;
  category: FollowUpCategory;
  label: string;
  indication: string;
  explanation: string;
  reportLine: string;
  detailedReportLine: string;
}

export const FOLLOW_UP_OPTIONS: FollowUpOption[] = [
  {
    id: 'agenda',
    category: 'confirmation',
    label: 'Agenda du sommeil sur 14 jours (minimum 7 jours)',
    indication: 'Indispensable devant tout dépistage positif ou doute diagnostique',
    explanation:
      'Permet de comparer les horaires de sommeil, la durée totale et les réveils entre les nuits/matins travaillés et les jours de repos (critère ICSD-3 : suivi recommandé sur au moins 14 jours).',
    reportLine:
      'Prescription d’un agenda du sommeil sur 14 jours (minimum 7 jours) couvrant postes travaillés et jours de repos.',
    detailedReportLine:
      'Prescription d’un agenda du sommeil sur 14 jours (minimum 7 jours) incluant postes travaillés et jours de repos, afin d’objectiver la réduction du temps total de sommeil et la désynchronisation veille-sommeil (critères ICSD-3).',
  },
  {
    id: 'actimetrie',
    category: 'confirmation',
    label: 'Actimétrie ambulatoire sur 7 à 14 jours (recommandation AASM)',
    indication: 'En complément de l’agenda du sommeil pour une mesure objective',
    explanation:
      'Capteur porté au poignet mesurant l’activité motrice sur 24h : recommandé par l’AASM pour documenter objectivement le rythme veille-sommeil et la fragmentation du sommeil diurne.',
    reportLine:
      'Indication d’une actimétrie ambulatoire sur 7 à 14 jours (recommandation AASM).',
    detailedReportLine:
      'Indication d’une actimétrie ambulatoire sur 7 à 14 jours (recommandation AASM) en association à l’agenda du sommeil, pour objectiver l’instabilité circadienne et la qualité du sommeil de récupération.',
  },
  {
    id: 'saos',
    category: 'differentiel',
    label: 'Dépistage d’un SAOS (polygraphie ventilatoire / polysomnographie)',
    indication: 'Si Epworth ≥ 10–11, somnolence après ≥ 2 j de repos (Q4 ≥ 3) ou signes évocateurs',
    explanation:
      'Rechercher ronflements, pauses respiratoires observées, nycturie, céphalées matinales, surpoids ou HTA. Une somnolence qui persiste les jours de repos oriente fortement vers un SAOS ou une hypersomnolence autonome.',
    reportLine:
      'Recherche d’un syndrome d’apnées obstructives du sommeil (SAOS) par polygraphie ventilatoire / bilan du sommeil.',
    detailedReportLine:
      'Recherche d’un syndrome d’apnées obstructives du sommeil (SAOS) — interrogatoire ciblé (ronflements, pauses, nycturie, HTA, IMC) et discussion d’une polygraphie ventilatoire nocturne devant la somnolence diurne.',
  },
  {
    id: 'comorbidites',
    category: 'differentiel',
    label: 'Bilan des autres diagnostics différentiels (SJSR, anxiété/dépression, toxiques)',
    indication: 'Si insomnie marquée (ISI ≥ 15) ou fatigue chronique inexpliquée',
    explanation:
      'Éliminer un syndrome des jambes sans repos (dosage de la ferritinémie si impatiences vespérales), un trouble anxiodépressif, ainsi qu’un mésusage de caféine, d’alcool ou d’hypnotiques utilisés pour induire le sommeil diurne.',
    reportLine:
      'Évaluation des comorbidités et diagnostics différentiels (SJSR, thymie, consommations de caféine/alcool/sédatifs).',
    detailedReportLine:
      'Recherche de diagnostics différentiels et facteurs aggravants : syndrome des jambes sans repos (ferritinémie si point d’appel), trouble anxiodépressif, et réévaluation des consommations (caféine en fin de poste, alcool ou hypnotiques pour dormir le jour).',
  },
  {
    id: 'chronotype',
    category: 'differentiel',
    label: 'Évaluation du chronotype (questionnaire de Horne-Östberg)',
    indication: 'Pour apprécier la tolérance biologique individuelle aux horaires de nuit',
    explanation:
      'Un chronotype « du soir » s’adapte généralement mieux aux postes de nuit, alors qu’un chronotype « du matin » présente un risque plus élevé de désynchronisation et d’intolérance au travail nocturne.',
    reportLine:
      'Complément par questionnaire de Horne-Östberg pour caractériser le chronotype.',
    detailedReportLine:
      'Évaluation du chronotype (questionnaire de Horne-Östberg) afin d’apprécier la tolérance individuelle aux postes de nuit ou très matinaux et d’éclairer un éventuel aménagement d’horaires.',
  },
  {
    id: 'hygiene',
    category: 'prise_en_charge',
    label: 'Mesures chronobiologiques & hygiène du sommeil posté',
    indication: 'À proposer systématiquement en première intention',
    explanation:
      'Exposition lumineuse en début/milieu de poste de nuit, lunettes filtrant la lumière vive sur le trajet retour matinal, chambre totalement obscure/calme pour le sommeil diurne, sieste prophylactique (20–30 min avant le poste) et arrêt de la caféine 4 à 6h avant le coucher.',
    reportLine:
      'Conseils chronobiologiques et d’hygiène du sommeil (lumière, obscurité diurne, sieste stratégique, gestion de la caféine).',
    detailedReportLine:
      'Éducation aux mesures chronobiologiques adaptées au travail posté : exposition lumineuse ciblée en début de poste de nuit, protection contre la lumière matinale au retour, environnement diurne obscur et calme, sieste prophylactique courte (20–30 min) avant le poste et arrêt de la caféine 4 à 6 heures avant le sommeil prévu.',
  },
  {
    id: 'tcci',
    category: 'prise_en_charge',
    label: 'Prise en charge de l’insomnie (TCC-I adaptée) / avis thérapeutique',
    indication: 'Si ISI ≥ 15 (insomnie modérée à sévère)',
    explanation:
      'La thérapie cognitivo-comportementale de l’insomnie (TCC-I) adaptée au travail posté est le traitement de référence. Une prescription encadrée de mélatonine pour faciliter le sommeil diurne peut être discutée selon le profil circadien.',
    reportLine:
      'Orientation vers une prise en charge comportementale de l’insomnie (TCC-I adaptée) et réévaluation thérapeutique.',
    detailedReportLine:
      'Indication d’une thérapie cognitivo-comportementale de l’insomnie (TCC-I) adaptée aux horaires postés devant le score ISI significatif, avec discussion médicale encadrée d’un soutien chronobiotique (mélatonine pour le sommeil diurne) si les troubles persistent.',
  },
  {
    id: 'medecine_travail',
    category: 'prise_en_charge',
    label: 'Coordination médecine du travail & prévention du risque accidentel',
    indication: 'Si somnolence au poste (Q3 ≥ 3, SSS ≥ 4) ou au volant (Q4 ≥ 2)',
    explanation:
      'Évaluer la sécurité au poste et sur le trajet domicile-travail (arrêt immédiat et sieste courte de 15–20 min si somnolence au volant). Discuter avec le médecin du travail d’un aménagement : rotation horaire (matin → après-midi → nuit), limitation des nuits consécutives ou reclassement temporaire.',
    reportLine:
      'Coordination avec le médecin du travail (aménagement des postes, prévention du risque routier et professionnel).',
    detailedReportLine:
      'Coordination recommandée avec le médecin du travail pour étudier un aménagement organisationnel (rotation en sens horaire, réduction du nombre de nuits consécutives, sécurisation des postes critiques) et rappel strict des règles de prudence au volant (pause/sieste courte en cas de somnolence sur le trajet retour).',
  },
  {
    id: 'centre_sommeil',
    category: 'prise_en_charge',
    label: 'Orientation vers une consultation spécialisée / Centre du sommeil',
    indication: 'Si retentissement sévère (ESS ≥ 16, ISI ≥ 22), échec de 1re ligne ou besoin d’actimétrie/PSG',
    explanation:
      'Indiquée pour confirmer un TTP sévère par actimétrie, explorer une pathologie intriquée (polysomnographie) ou discuter des traitements spécialisés (ex. agents éveillants ou protocole chronobiologique supervisé).',
    reportLine:
      'Orientation vers une consultation spécialisée en médecine du sommeil.',
    detailedReportLine:
      'Orientation vers une consultation spécialisée en centre du sommeil pour bilan objectif (actimétrie et/ou polysomnographie) et prise en charge spécialisée devant la sévérité ou la complexité du tableau clinique.',
  },
];

