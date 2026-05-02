'use client';

import CopyButton from './CopyButton';
import { downloadText, outputToText } from '@/lib/download';
import { StrategicOutput } from '@/lib/types';

const followUps = [
  'Make more public-facing',
  'Make more direct',
  'Make more executive-ready',
  'Make more community-centered',
  'Shorten',
  'Turn into slide bullets',
  'Expand Q&A',
  'Prepare for hard questions',
  'Turn this into an ask',
  'Add missing proof points',
];

const joinList = (items: string[]) => (items.length ? items.join('; ') : '—');

export default function ToolOutput({
  output,
  onFollowUp,
  loading,
}: {
  output: StrategicOutput;
  onFollowUp: (action: string) => void;
  loading: boolean;
}) {
  return (
    <div className="space-y-5 rounded-md border border-neutral-200 bg-white p-6 md:p-7">
      <h2 className="text-xl font-semibold md:text-2xl">Structured Output</h2>

      <section>
        <h3 className="font-semibold">1. Suggested Version</h3>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{output.suggestedVersion}</p>
      </section>

      <section>
        <h3 className="font-semibold">2. Message Fit Review</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          <li>
            <strong>What&apos;s working:</strong> {joinList(output.messageFitReview.whatsWorking)}
          </li>
          <li>
            <strong>What may be unclear:</strong> {joinList(output.messageFitReview.whatMayBeUnclear)}
          </li>
          <li>
            <strong>What may be misread:</strong> {joinList(output.messageFitReview.whatMayBeMisread)}
          </li>
          <li>
            <strong>How to strengthen it:</strong> {joinList(output.messageFitReview.howToStrengthen)}
          </li>
        </ul>
      </section>

      <section>
        <h3 className="font-semibold">3. Preserve Intent Check</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          <li>
            <strong>Core intent preserved:</strong> {output.preserveIntentCheck.coreIntentPreserved}
          </li>
          <li>
            <strong>Framing shifted:</strong> {output.preserveIntentCheck.framingShifted}
          </li>
          <li>
            <strong>What stayed the same:</strong> {output.preserveIntentCheck.whatStayedTheSame}
          </li>
          <li>
            <strong>What became clearer or more concrete:</strong> {output.preserveIntentCheck.whatBecameClearer}
          </li>
        </ul>
      </section>

      <section>
        <h3 className="font-semibold">4. Potential Misread</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          {output.potentialMisread.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="font-semibold">5. Audience Priority Lens</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          {output.audiencePriorityLens.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="font-semibold">6. Why This Framing Works</h3>
        <p className="mt-2 text-sm leading-relaxed">{output.whyThisFramingWorks}</p>
      </section>

      <section>
        <h3 className="font-semibold">7. Talking Points</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          {output.talkingPoints.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="font-semibold">8. Likely Questions & Responses</h3>
        <div className="mt-2 space-y-3">
          {output.likelyQuestionsAndResponses.map((item, index) => (
            <div key={index} className="border-l-2 border-neutral-300 pl-3 text-sm leading-relaxed">
              <p>
                <strong>Likely concern:</strong> {item.likelyConcern}
              </p>
              <p>
                <strong>Suggested response:</strong> {item.suggestedResponse}
              </p>
              <p>
                <strong>Bridge back to outcomes:</strong> {item.bridgeBackToOutcomes}
              </p>
              <p>
                <strong>Phrase to avoid:</strong> {item.phraseToAvoid}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-semibold">9. Missing Proof Points</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          {output.missingProofPoints.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="font-semibold">10. Length Options</h3>
        <p className="mt-2 text-sm leading-relaxed">
          <strong>One-sentence version:</strong> {output.lengthOptions.oneSentence}
        </p>
        <p className="mt-2 text-sm leading-relaxed">
          <strong>Short paragraph:</strong> {output.lengthOptions.shortParagraph}
        </p>
        <div className="mt-2 text-sm leading-relaxed">
          <p>
            <strong>3 bullets:</strong>
          </p>
          <ul className="list-disc pl-5">
            {output.lengthOptions.threeBullets.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="border-t border-neutral-200 pt-4">
        <p className="mb-2 text-sm font-medium">Follow-up actions</p>
        <div className="flex flex-wrap gap-2">
          {followUps.map((action) => (
            <button
              key={action}
              disabled={loading}
              onClick={() => onFollowUp(action)}
              className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm transition hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {action}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-neutral-200 pt-4">
        <CopyButton label="Copy Suggested Version" text={output.suggestedVersion} />
        <CopyButton label="Copy Talking Points" text={output.talkingPoints.join('\n')} />
        <CopyButton label="Copy Full Output" text={outputToText(output)} />
        <button
          className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm transition hover:bg-neutral-50"
          onClick={() => downloadText('strategic-message.txt', outputToText(output))}
        >
          Download .txt
        </button>
      </div>
    </div>
  );
}
