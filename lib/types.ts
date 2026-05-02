export type ToolInput = {
  message: string;
  audience: string;
  mode: string;
  outputFormat: string;
  goalContext?: string;
  emphasis?: string;
  followUpAction?: string;
  currentOutput?: StrategicOutput | null;
};

export type StrategicOutput = {
  suggestedVersion: string;
  messageFitReview: {
    whatsWorking: string[];
    whatMayBeUnclear: string[];
    whatMayBeMisread: string[];
    howToStrengthen: string[];
  };
  preserveIntentCheck: {
    coreIntentPreserved: string;
    framingShifted: string;
    whatStayedTheSame: string;
    whatBecameClearer: string;
  };
  potentialMisread: string[];
  audiencePriorityLens: string[];
  whyThisFramingWorks: string;
  talkingPoints: string[];
  likelyQuestionsAndResponses: Array<{
    likelyConcern: string;
    suggestedResponse: string;
    bridgeBackToOutcomes: string;
    phraseToAvoid: string;
  }>;
  missingProofPoints: string[];
  lengthOptions: {
    oneSentence: string;
    shortParagraph: string;
    threeBullets: string[];
  };
};
