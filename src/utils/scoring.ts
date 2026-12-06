import {
  EPWORTH_ITEMS,
  EPWORTH_OPTIONS,
  FOLLOW_UP_OPTIONS,
  ISI_ITEMS,
  STANFORD_LEVELS,
  SWDSQ_CONSTANTS,
  SWDSQ_ITEMS,
} from '../data/scales';

export type SwdsqAnswers = Partial<Record<'q1' | 'q2' | 'q3' | 'q4', number>>;
export type EpworthAnswers = Record<string, number | undefined>;
export type IsiAnswers = Record<string, number | undefined>;

export interface ClinicalContext {
  patientRef: string;
  date: string;
  age: string;
  shiftType: string;
  seniority: string;
  symptomDuration: string;
  notes: string;
}

export interface QuestionnaireState {
  context: ClinicalContext;
  swdsq: SwdsqAnswers;
  epworth: EpworthAnswers;
  isi: IsiAnswers;
  stanfordScore: number | null;
  stanfordTiming: string;
  followUpIds: string[];
}

export type SeverityTone = 'neutral' | 'nominal' | 'caution' | 'alert';

export interface SwdsqResult {
  completedCount: number;
  isComplete: boolean;
  lowRiskScore: number | null;
  highRiskScore: number | null;
  isHighRisk: boolean | null;
  label: string;
  detail: string;
  tone: SeverityTone;
}

export interface EpworthResult {
  completedCount: number;
  isComplete: boolean;
  score: number | null;
  label: string;
  detail: string;
  tone: SeverityTone;
}

export interface IsiResult {
  completedCount: number;
  isComplete: boolean;
  score: number | null;
  label: string;
  detail: string;
  tone: SeverityTone;
}

export interface StanfordResult {
  isComplete: boolean;
  score: number | null;
  statementFr: string | null;
  label: string;
  detail: string;
  tone: SeverityTone;
}

export function computeSwdsq(answers: SwdsqAnswers): SwdsqResult {
  const keys: Array<'q1' | 'q2' | 'q3' | 'q4'> = ['q1', 'q2', 'q3', 'q4'];
  const completedCount = keys.filter((k) => typeof answers[k] === 'number').length;

  if (completedCount < 4) {
    return {
      completedCount,
      isComplete: false,
      lowRiskScore: null,
      highRiskScore: null,
      isHighRisk: null,
      label: completedCount === 0 ? 'Non complété' : `En cours (${completedCount}/4)`,
      detail: 'Renseigner les 4 items pour calculer les fonctions discriminantes de Barger (2012).',
      tone: 'neutral',
    };
  }

  let lowRiskScore = SWDSQ_CONSTANTS.lowRisk;
  let highRiskScore = SWDSQ_CONSTANTS.highRisk;

  for (const item of SWDSQ_ITEMS) {
    const val = answers[item.id]!;
    lowRiskScore += val * item.lowRiskCoeff;
    highRiskScore += val * item.highRiskCoeff;
  }

  const isHighRisk = highRiskScore > lowRiskScore;

  return {
    completedCount: 4,
    isComplete: true,
    lowRiskScore,
    highRiskScore,
    isHighRisk,
    label: isHighRisk ? 'Dépistage positif — Risque élevé de TTP' : 'Dépistage négatif — Risque faible de TTP',
    detail: isHighRisk
      ? 'Score discriminant « Risque élevé » supérieur au score « Risque faible » (VPP 89 %, Se 0,74, Sp 0,82). Confirmation diagnostique recommandée par agenda du sommeil ± actimétrie.'
      : 'Score discriminant « Risque faible » supérieur au score « Risque élevé ». Peu en faveur d’un trouble caractérisé du travail posté selon le SWDSQ.',
    tone: isHighRisk ? 'alert' : 'nominal',
  };
}

export function computeEpworth(answers: EpworthAnswers): EpworthResult {
  const completedCount = EPWORTH_ITEMS.filter((item) => typeof answers[item.id] === 'number').length;

  if (completedCount < EPWORTH_ITEMS.length) {
    return {
      completedCount,
      isComplete: false,
      score: null,
      label: completedCount === 0 ? 'Non complété' : `En cours (${completedCount}/8)`,
      detail: 'Évalue la somnolence diurne habituelle (seuil ≥ 11 dans le travail posté).',
      tone: 'neutral',
    };
  }

  const score = EPWORTH_ITEMS.reduce((sum, item) => sum + (answers[item.id] ?? 0), 0);

  if (score >= 16) {
    return {
      completedCount: 8,
      isComplete: true,
      score,
      label: 'Somnolence diurne excessive sévère',
      detail: 'Score ≥ 16/24 : retentissement majeur sur la vigilance ; dépistage d’un SAOS et évaluation du risque routier/professionnel indispensables.',
      tone: 'alert',
    };
  }

  if (score >= 11) {
    return {
      completedCount: 8,
      isComplete: true,
      score,
      label: 'Somnolence diurne excessive',
      detail: 'Score ≥ 11/24 (seuil de référence en travail posté, et ≥ 10 sur l’échelle générale) : somnolence pathologique, orienter également vers la recherche d’un SAOS ou autre trouble du sommeil.',
      tone: 'caution',
    };
  }

  if (score === 10) {
    return {
      completedCount: 8,
      isComplete: true,
      score,
      label: 'Somnolence diurne limite (seuil général ≥ 10 atteint)',
      detail: 'Score = 10/24 : atteint le seuil d’alerte général de la feuille Epworth (≥ 10), juste en dessous du seuil habituellement retenu dans le travail posté (≥ 11). À réévaluer selon le retentissement clinique.',
      tone: 'caution',
    };
  }

  return {
    completedCount: 8,
    isComplete: true,
    score,
    label: 'Somnolence diurne dans les limites de la normale',
    detail: 'Score ≤ 9/24 : absence d’hypersomnolence diurne habituelle objectivée à l’Epworth.',
    tone: 'nominal',
  };
}

export function computeIsi(answers: IsiAnswers): IsiResult {
  const completedCount = ISI_ITEMS.filter((item) => typeof answers[item.id] === 'number').length;

  if (completedCount < ISI_ITEMS.length) {
    return {
      completedCount,
      isComplete: false,
      score: null,
      label: completedCount === 0 ? 'Non complété' : `En cours (${completedCount}/7)`,
      detail: 'Score de 0 à 28 (8–14 infraclinique · 15–21 modérée · 22–28 sévère).',
      tone: 'neutral',
    };
  }

  const score = ISI_ITEMS.reduce((sum, item) => sum + (answers[item.id] ?? 0), 0);

  if (score >= 22) {
    return {
      completedCount: 7,
      isComplete: true,
      score,
      label: 'Insomnie clinique sévère',
      detail: 'Score 22–28/28 : insomnie sévère à fort retentissement diurne.',
      tone: 'alert',
    };
  }

  if (score >= 15) {
    return {
      completedCount: 7,
      isComplete: true,
      score,
      label: 'Insomnie clinique modérée',
      detail: 'Score 15–21/28 : insomnie cliniquement significative nécessitant une prise en charge spécifique.',
      tone: 'alert',
    };
  }

  if (score >= 8) {
    return {
      completedCount: 7,
      isComplete: true,
      score,
      label: 'Insomnie infraclinique',
      detail: 'Score 8–14/28 : symptômes d’insomnie sous-seuil à surveiller et corréler aux cycles de postes.',
      tone: 'caution',
    };
  }

  return {
    completedCount: 7,
    isComplete: true,
    score,
    label: 'Absence d’insomnie cliniquement significative',
    detail: 'Score 0–7/28 : qualité d’endormissement et de maintien du sommeil préservée.',
    tone: 'nominal',
  };
}

export function computeStanford(score: number | null, timing: string): StanfordResult {
  if (score === null) {
    return {
      isComplete: false,
      score: null,
      statementFr: null,
      label: 'Non évaluée',
      detail: 'Cotation instantanée de la somnolence (1 à 7), idéalement pendant le poste.',
      tone: 'neutral',
    };
  }

  const level = STANFORD_LEVELS.find((l) => l.score === score)!;

  if (score >= 5) {
    return {
      isComplete: true,
      score,
      statementFr: level.statementFr,
      label: 'Somnolence marquée / risque de perte de vigilance',
      detail: `Degré ${score}/7 (${timing}) : baisse sévère de la vigilance incompatible avec les tâches critiques ou la conduite sans mesure corrective.`,
      tone: 'alert',
    };
  }

  if (score === 4) {
    return {
      isComplete: true,
      score,
      statementFr: level.statementFr,
      label: 'Baisse de vigilance modérée',
      detail: `Degré 4/7 (${timing}) : ralentissement débutant ; vigilance à surveiller en fin de poste ou sur le trajet retour.`,
      tone: 'caution',
    };
  }

  return {
    isComplete: true,
    score,
    statementFr: level.statementFr,
    label: 'Vigilance conservée',
    detail: `Degré ${score}/7 (${timing}) : niveau d’éveil satisfaisant au moment de l’évaluation.`,
    tone: 'nominal',
  };
}

function formatDateFr(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function buildClinicalSynthesis(
  state: QuestionnaireState,
  swdsq: SwdsqResult,
  epworth: EpworthResult,
  isi: IsiResult,
  stanford: StanfordResult
): string[] {
  const lines: string[] = [];

  if (swdsq.isComplete) {
    if (swdsq.isHighRisk) {
      lines.push(
        'Dépistage positif au SWDSQ (Barger 2012) en faveur d’un trouble du sommeil lié au travail posté (TTP).'
      );
    } else {
      lines.push(
        'Dépistage négatif au SWDSQ (risque faible de TTP selon l’algorithme de Barger 2012).'
      );
    }
  }

  if (swdsq.isComplete && (state.swdsq.q4 ?? 1) >= 3) {
    lines.push(
      'Attention : somnolence au volant persistante après ≥ 2 jours de repos (Q4 ≥ 3), devant faire rechercher un trouble du sommeil associé (SAOS, dette chronique ou hypersomnolence primaire).'
    );
  }

  if (epworth.isComplete && epworth.score !== null && epworth.score >= 11) {
    lines.push(
      `Somnolence diurne excessive à l’Epworth (${epworth.score}/24, seuil ≥ 11) : évaluer le risque accidentel et éliminer un syndrome d’apnées obstructives du sommeil.`
    );
  } else if (epworth.isComplete && epworth.score === 10) {
    lines.push(
      'Score d’Epworth à 10/24 (seuil général d’alerte ≥ 10 atteint ; seuil de référence travail posté ≥ 11) : à surveiller selon le retentissement clinique.'
    );
  }

  if (isi.isComplete && isi.score !== null && isi.score >= 15) {
    lines.push(
      `Insomnie cliniquement significative à l’ISI (${isi.score}/28 : ${isi.label.toLowerCase()}).`
    );
  } else if (isi.isComplete && isi.score !== null && isi.score >= 8) {
    lines.push(
      `Symptômes d’insomnie infraclinique à l’ISI (${isi.score}/28).`
    );
  }

  if (stanford.isComplete && stanford.score !== null && stanford.score >= 4) {
    lines.push(
      `Somnolence instantanée notable à la Stanford Sleepiness Scale (${stanford.score}/7 — ${state.stanfordTiming.toLowerCase()}).`
    );
  }

  if (state.context.symptomDuration === '≥ 3 mois (critère ICSD-3)' || state.context.symptomDuration === '> 1 an') {
    lines.push(
      `Ancienneté des symptômes (${state.context.symptomDuration}) compatible avec le critère de chronicité ICSD-3 (≥ 3 mois).`
    );
  }

  if (lines.length === 0) {
    lines.push('Renseigner au moins une échelle pour générer une synthèse clinique automatisée.');
  }

  return lines;
}

export type ReportFormat = 'synthetique' | 'detaille';

export function generateClinicalReport(
  state: QuestionnaireState,
  format: ReportFormat
): string {
  const swdsq = computeSwdsq(state.swdsq);
  const epworth = computeEpworth(state.epworth);
  const isi = computeIsi(state.isi);
  const stanford = computeStanford(state.stanfordScore, state.stanfordTiming);

  const lines: string[] = [];
  const dateFr = formatDateFr(state.context.date);

  lines.push('COMPTE RENDU DE DÉPISTAGE — TROUBLE DU SOMMEIL LIÉ AU TRAVAIL POSTÉ (TTP)');
  lines.push('======================================================================');

  // Context block
  const contextParts: string[] = [];
  if (dateFr) contextParts.push(`Date : ${dateFr}`);
  if (state.context.patientRef.trim()) contextParts.push(`Patient : ${state.context.patientRef.trim()}`);
  if (state.context.age.trim()) contextParts.push(`Âge : ${state.context.age.trim()} ans`);
  if (contextParts.length > 0) {
    lines.push(contextParts.join(' | '));
  }

  const shiftParts: string[] = [];
  if (state.context.shiftType) shiftParts.push(`Rythme : ${state.context.shiftType}`);
  if (state.context.seniority.trim()) shiftParts.push(`Ancienneté : ${state.context.seniority.trim()}`);
  if (state.context.symptomDuration) shiftParts.push(`Durée des symptômes : ${state.context.symptomDuration}`);
  if (shiftParts.length > 0) {
    lines.push(shiftParts.join(' | '));
  }

  lines.push('');
  lines.push('1. RÉSULTATS DES ÉCHELLES');
  lines.push('-------------------------');

  // SWDSQ
  if (swdsq.isComplete && swdsq.lowRiskScore !== null && swdsq.highRiskScore !== null) {
    lines.push(
      `• SWDSQ (Barger, 2012 — 4 items) : ${swdsq.isHighRisk ? 'POSITIF (Risque élevé de TTP)' : 'NÉGATIF (Risque faible de TTP)'}`
    );
    if (format === 'detaille') {
      lines.push(
        `  Fonctions discriminantes de Fisher : Risque élevé = ${swdsq.highRiskScore.toFixed(2).replace('.', ',')} vs Risque faible = ${swdsq.lowRiskScore.toFixed(2).replace('.', ',')}`
      );
      for (const item of SWDSQ_ITEMS) {
        const val = state.swdsq[item.id];
        const opt = item.options.find((o) => o.value === val);
        lines.push(`  - ${item.code} : ${opt ? `${opt.label} (${val}/4)` : 'Non renseigné'}`);
      }
    }
  } else if (swdsq.completedCount > 0) {
    lines.push(`• SWDSQ (Barger, 2012) : Incomplet (${swdsq.completedCount}/4 items renseignés)`);
  } else {
    lines.push('• SWDSQ (Barger, 2012) : Non réalisé');
  }

  // Epworth
  if (epworth.isComplete && epworth.score !== null) {
    lines.push(`• Échelle d’Epworth (ESS) : ${epworth.score}/24 — ${epworth.label}`);
    if (format === 'detaille') {
      for (const item of EPWORTH_ITEMS) {
        const val = state.epworth[item.id]!;
        const opt = EPWORTH_OPTIONS.find((o) => o.value === val);
        lines.push(`  - ${item.situation} : ${val}/3 (${opt?.label ?? ''})`);
      }
    }
  } else if (epworth.completedCount > 0) {
    lines.push(`• Échelle d’Epworth (ESS) : Incomplète (${epworth.completedCount}/8 items renseignés)`);
  } else if (format === 'detaille') {
    lines.push('• Échelle d’Epworth (ESS) : Non réalisée');
  }

  // ISI
  if (isi.isComplete && isi.score !== null) {
    lines.push(`• Index de Sévérité de l’Insomnie (ISI) : ${isi.score}/28 — ${isi.label}`);
    if (format === 'detaille') {
      for (const item of ISI_ITEMS) {
        const val = state.isi[item.id]!;
        lines.push(`  - ${item.numberLabel} ${item.label} : ${val}/4 (${item.anchors[val]})`);
      }
    }
  } else if (isi.completedCount > 0) {
    lines.push(`• Index de Sévérité de l’Insomnie (ISI) : Incomplet (${isi.completedCount}/7 items renseignés)`);
  } else if (format === 'detaille') {
    lines.push('• Index de Sévérité de l’Insomnie (ISI) : Non réalisé');
  }

  // Stanford
  if (stanford.isComplete && stanford.score !== null) {
    lines.push(
      `• Stanford Sleepiness Scale (SSS) : ${stanford.score}/7 (${state.stanfordTiming}) — ${stanford.label}`
    );
    if (format === 'detaille' && stanford.statementFr) {
      lines.push(`  Descripteur retenu : « ${stanford.statementFr} »`);
    }
  } else if (format === 'detaille') {
    lines.push('• Stanford Sleepiness Scale (SSS) : Non réalisée');
  }

  // Clinical Synthesis
  const synthesis = buildClinicalSynthesis(state, swdsq, epworth, isi, stanford);
  lines.push('');
  lines.push('2. SYNTHÈSE CLINIQUE');
  lines.push('--------------------');
  for (const s of synthesis) {
    lines.push(`- ${s}`);
  }

  // Follow-up & plan
  const selectedFollowUps = FOLLOW_UP_OPTIONS.filter((f) => state.followUpIds.includes(f.id));
  if (selectedFollowUps.length > 0 || state.context.notes.trim()) {
    lines.push('');
    lines.push('3. ORIENTATION & CONDUITE À TENIR');
    lines.push('---------------------------------');
    for (const f of selectedFollowUps) {
      lines.push(`- ${format === 'detaille' ? f.detailedReportLine : f.reportLine}`);
    }
    if (state.context.notes.trim()) {
      lines.push('');
      lines.push(`Commentaire clinique : ${state.context.notes.trim()}`);
    }
  }

  if (format === 'detaille') {
    lines.push('');
    lines.push(
      'Références : SWDSQ (Barger et al., SLEEP 2012 ; Se 0,74, Sp 0,82, VPP 89 %) ; ESS (Johns, 1991 ; seuil général ≥ 10, seuil travail posté ≥ 11) ; ISI (Morin, 2001) ; SSS (Hoddes, 1973) ; Agenda du sommeil ± actimétrie (ICSD-3 / AASM).'
    );
  }

  return lines.join('\n');
}

export interface DiagnosticGuidanceItem {
  title: string;
  summary: string;
  tone: SeverityTone;
}

export function getSuggestedFollowUpReasons(state: QuestionnaireState): Record<string, string> {
  const swdsq = computeSwdsq(state.swdsq);
  const epworth = computeEpworth(state.epworth);
  const isi = computeIsi(state.isi);
  const stanford = computeStanford(state.stanfordScore, state.stanfordTiming);

  const reasons: Record<string, string> = {};

  if (swdsq.isComplete && swdsq.isHighRisk) {
    reasons.agenda = 'SWDSQ positif — confirmation ICSD-3 requise';
    reasons.actimetrie = 'SWDSQ positif — recommandation AASM';
    reasons.hygiene = 'Mesures de 1re intention dans le TTP';
    reasons.chronotype = 'Utile pour évaluer la tolérance aux postes de nuit';
  }

  if (
    (epworth.isComplete && epworth.score !== null && epworth.score >= 10) ||
    (swdsq.isComplete && (state.swdsq.q4 ?? 1) >= 3)
  ) {
    const parts: string[] = [];
    if (epworth.isComplete && epworth.score !== null && epworth.score >= 10) {
      parts.push(`Epworth ${epworth.score}/24`);
    }
    if (swdsq.isComplete && (state.swdsq.q4 ?? 1) >= 3) {
      parts.push('somnolence persistante après ≥ 2 j de repos (Q4)');
    }
    reasons.saos = parts.join(' + ');
  }

  if (isi.isComplete && isi.score !== null && isi.score >= 15) {
    reasons.tcci = `ISI ${isi.score}/28 (${isi.label.toLowerCase()})`;
    reasons.comorbidites = 'Insomnie clinique — rechercher anxiété/dépression, SJSR ou hypnotiques';
    if (!reasons.agenda) {
      reasons.agenda = 'ISI ≥ 15 — objectiver le rythme veille-sommeil';
    }
  } else if (isi.isComplete && isi.score !== null && isi.score >= 8) {
    reasons.hygiene = reasons.hygiene ?? `ISI ${isi.score}/28 (insomnie infraclinique)`;
  }

  const workSleepiness = (state.swdsq.q3 ?? 1) >= 3;
  const drivingSleepiness = (state.swdsq.q4 ?? 1) >= 2;
  const highStanford = stanford.isComplete && stanford.score !== null && stanford.score >= 4;

  if (workSleepiness || drivingSleepiness || highStanford || (swdsq.isComplete && swdsq.isHighRisk)) {
    const safetyReasons: string[] = [];
    if (workSleepiness) safetyReasons.push('assoupissement au travail (Q3 ≥ 3)');
    if (drivingSleepiness) safetyReasons.push('risque au volant (Q4 ≥ 2)');
    if (highStanford && stanford.score !== null) safetyReasons.push(`Stanford ${stanford.score}/7`);
    reasons.medecine_travail =
      safetyReasons.length > 0
        ? `Risque vigilance : ${safetyReasons.join(', ')}`
        : 'TTP suspecté — aménagement de poste à discuter';
  }

  if (
    (epworth.isComplete && epworth.score !== null && epworth.score >= 16) ||
    (isi.isComplete && isi.score !== null && isi.score >= 22) ||
    (swdsq.isComplete &&
      swdsq.isHighRisk &&
      epworth.isComplete &&
      epworth.score !== null &&
      epworth.score >= 11 &&
      isi.isComplete &&
      isi.score !== null &&
      isi.score >= 15)
  ) {
    reasons.centre_sommeil = 'Retentissement sévère ou tableau mixte complexe';
  }

  return reasons;
}

export function getDiagnosticGuidance(state: QuestionnaireState): DiagnosticGuidanceItem[] {
  const swdsq = computeSwdsq(state.swdsq);
  const epworth = computeEpworth(state.epworth);
  const isi = computeIsi(state.isi);
  const stanford = computeStanford(state.stanfordScore, state.stanfordTiming);

  const items: DiagnosticGuidanceItem[] = [];

  // 1. Primary diagnostic hypothesis (TTP / ICSD-3)
  if (swdsq.isComplete) {
    const duration = state.context.symptomDuration;
    const isChronic = duration === '≥ 3 mois (critère ICSD-3)' || duration === '> 1 an';
    if (swdsq.isHighRisk) {
      items.push({
        title: 'Orientation principale : forte suspicion de Trouble du Travail Posté (TTP)',
        summary: isChronic
          ? 'SWDSQ positif (VPP 89 %) et durée ≥ 3 mois compatible avec les critères ICSD-3. Étape suivante indispensable : confirmer objectivement la réduction du temps de sommeil par agenda sur 14 jours ± actimétrie (AASM).'
          : 'SWDSQ positif (VPP 89 %). Vérifier la durée d’évolution (le diagnostic ICSD-3 requiert ≥ 3 mois de symptômes) et prescrire un agenda du sommeil sur 14 jours ± actimétrie pour objectiver la désynchronisation.',
        tone: 'alert',
      });
    } else {
      items.push({
        title: 'Orientation principale : dépistage SWDSQ négatif (risque faible de TTP)',
        summary:
          'L’algorithme de Barger ne classe pas le patient à haut risque de TTP. Si des plaintes persistent (Epworth ou ISI élevé), explorer en priorité une insomnie chronique autonome, un SAOS ou une dette globale de sommeil.',
        tone: 'nominal',
      });
    }
  } else {
    items.push({
      title: 'Rappel des 4 critères diagnostiques ICSD-3 du Trouble du Travail Posté',
      summary:
        '(1) Insomnie et/ou somnolence excessive liées à un horaire empiétant sur le temps habituel de sommeil ; (2) Symptômes présents depuis ≥ 3 mois ; (3) Réduction du temps total de sommeil objectivée sur un agenda ≥ 14 jours ± actimétrie ; (4) Troubles non mieux expliqués par un autre trouble du sommeil ou une cause médicale/toxique.',
      tone: 'neutral',
    });
  }

  // 2. Phenotype & Differential Diagnosis
  const hasHighEss = epworth.isComplete && epworth.score !== null && epworth.score >= 10;
  const hasHighIsi = isi.isComplete && isi.score !== null && isi.score >= 15;
  const persistsOnRestDays = swdsq.isComplete && (state.swdsq.q4 ?? 1) >= 3;

  if (hasHighEss || persistsOnRestDays) {
    items.push({
      title: 'Diagnostics différentiels prioritaires : éliminer un SAOS ou une hypersomnolence autonome',
      summary: persistsOnRestDays
        ? 'La persistance d’une somnolence au volant après ≥ 2 jours de repos (SWDSQ Q4 ≥ 3) ne peut pas s’expliquer uniquement par le décalage des postes : rechercher activement un SAOS (polygraphie), une dette chronique majeure ou un trouble central d’hypersomnolence.'
        : `L’Epworth atteint ${epworth.score}/24 (seuil général ≥ 10, travail posté ≥ 11) : interroger sur les ronflements, pauses respiratoires, nycturie et facteurs métaboliques afin d’écarter un SAOS associé.`,
      tone: epworth.score !== null && epworth.score >= 16 ? 'alert' : 'caution',
    });
  }

  if (hasHighIsi) {
    items.push({
      title: `Composante insomnie marquée (ISI ${isi.score}/28)`,
      summary:
        'L’insomnie diurne après poste de nuit (ou anticipatoire avant poste matinal) majore la dette de sommeil. Privilégier les mesures chronobiologiques + TCC-I adaptée et vérifier l’absence d’anxiété/dépression, de SJSR ou d’abus de caféine/hypnotiques.',
      tone: isi.score !== null && isi.score >= 22 ? 'alert' : 'caution',
    });
  }

  // 3. Immediate safety & occupational vigilance
  const highWorkRisk =
    (state.swdsq.q3 ?? 1) >= 3 ||
    (state.swdsq.q4 ?? 1) >= 2 ||
    (stanford.isComplete && stanford.score !== null && stanford.score >= 4) ||
    (epworth.isComplete && epworth.score !== null && epworth.score >= 16);

  if (highWorkRisk) {
    items.push({
      title: 'Vigilance immédiate : sécurité au poste de travail et conduite automobile',
      summary:
        'Un risque d’assoupissement au travail ou sur le trajet retour est signalé. Informer le patient sur les conduites d’urgence au volant (arrêt dès les premiers signes, sieste de 15–20 min) et proposer une coordination avec le médecin du travail.',
      tone: 'alert',
    });
  }

  return items;
}

