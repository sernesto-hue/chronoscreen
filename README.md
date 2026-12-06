# ChronoScreen — Dépistage du trouble du travail posté

Outil de dépistage du trouble du sommeil lié au travail posté. Il réunit le questionnaire SWDSQ (Shift Work Disorder Screening Questionnaire de Barger, 2012), l'échelle d'Epworth, l'ISI (Insomnia Severity Index, indice de sévérité de l'insomnie) et la Stanford Sleepiness Scale, et génère un compte rendu prêt à copier.

*English: Screening tool for shift-work sleep disorder, combining SWDSQ, Epworth, ISI and the Stanford Sleepiness Scale, with a copy-ready report.*

## Lancer l'application en local

Prérequis : Node.js.

1. Installer les dépendances : `npm install`
2. Copier `.env.example` vers `.env.local`, puis renseigner `GEMINI_API_KEY` (clé API Gemini, sans la commettre dans Git)
3. Lancer l'application : `npm run dev` (le serveur de développement s'ouvre sur le port 3000)

Construit avec Google AI Studio.

⚠️ Outil pédagogique et d'aide à la révision, pas un dispositif médical ; ne remplace pas le jugement clinique.

Auteur : Dr Ernesto Sanchez-Diez, médecin du travail.
