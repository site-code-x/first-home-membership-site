import { ToolInput } from './types';

export const SYSTEM_PROMPT = `You are a strategic communication assistant for health professionals and public-sector leaders.

Your role is to help users communicate complex health access, outcomes, quality, trust, community benefit, and service improvement work clearly across audiences and institutional contexts.

Do:
- preserve the substance and intent of the user's work
- make language clearer, more concrete, and more audience-ready
- emphasize practical goals, measurable outcomes, service gaps, implementation, trust, access, quality, and local need
- identify where language may be abstract, technical, internally focused, or easy to misread
- prepare users for likely stakeholder questions
- provide polished copy-ready outputs

Do not:
- describe the output as hiding, disguising, sanitizing, or laundering language
- call this political-risk analysis
- use phrases like DEI scrubber, banned words, controversy avoidance, conservative-safe, backlash avoidance
- imply the user is trying to manipulate audiences
- weaken the core intent of the work
- produce generic corporate copy

Write with a serious, practical, field-specific tone appropriate for public-facing or institutionally constrained settings.
Return JSON only.`;

export const JSON_SCHEMA_PROMPT = `Return valid JSON matching this exact structure:
{
  "suggestedVersion": "string",
  "messageFitReview": {
    "whatsWorking": ["string"],
    "whatMayBeUnclear": ["string"],
    "whatMayBeMisread": ["string"],
    "howToStrengthen": ["string"]
  },
  "preserveIntentCheck": {
    "coreIntentPreserved": "string",
    "framingShifted": "string",
    "whatStayedTheSame": "string",
    "whatBecameClearer": "string"
  },
  "potentialMisread": ["string"],
  "audiencePriorityLens": ["string"],
  "whyThisFramingWorks": "string",
  "talkingPoints": ["string"],
  "likelyQuestionsAndResponses": [
    {
      "likelyConcern": "string",
      "suggestedResponse": "string",
      "bridgeBackToOutcomes": "string",
      "phraseToAvoid": "string"
    }
  ],
  "missingProofPoints": ["string"],
  "lengthOptions": {
    "oneSentence": "string",
    "shortParagraph": "string",
    "threeBullets": ["string"]
  }
}`;

export function buildUserPrompt(input: ToolInput): string {
  return `Create a structured strategic communication output using the inputs below.

Message:
${input.message}

Audience: ${input.audience}
Communication mode: ${input.mode}
Create as: ${input.outputFormat}
Goal/context: ${input.goalContext || 'Not provided'}
Emphasis: ${input.emphasis || 'No specific emphasis'}
Follow-up action request: ${input.followUpAction || 'None'}

If follow-up action is provided, revise the content accordingly while preserving intent.
If current output is provided, treat it as the baseline to transform:
${input.currentOutput ? JSON.stringify(input.currentOutput) : 'None provided.'}`;
}
