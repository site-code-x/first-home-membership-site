'use client';

import { useState } from 'react';
import ToolOutput from './ToolOutput';
import { StrategicOutput, ToolInput } from '@/lib/types';

const audiences = [
  'Executives / Board',
  'Funders / Donors',
  'Policymakers',
  'Community Partners',
  'Staff / Internal Team',
  'Clinicians / Health Professionals',
  'General Public',
  'Media',
];
const modes = [
  'Standard',
  'Public-facing',
  'Cautious',
  'Highly constrained',
  'Internal / trusted audience',
  'Executive-ready',
  'Community-centered',
];
const formats = [
  'Revised message',
  'Talking points',
  'Board memo',
  'Funder pitch',
  'Public statement',
  'Staff email',
  'Slide bullets',
  'Q&A prep',
  'Meeting prep',
  'Short email',
  'One-page memo',
];
const emphasisOptions = [
  'No specific emphasis',
  'Access',
  'Outcomes',
  'Quality',
  'Cost / efficiency',
  'Community trust',
  'Compliance',
  'Patient experience',
  'Workforce',
  'Local need',
];

export default function ToolForm() {
  const [form, setForm] = useState<ToolInput>({
    message: '',
    audience: audiences[0],
    mode: modes[0],
    outputFormat: formats[0],
    goalContext: '',
    emphasis: emphasisOptions[0],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [output, setOutput] = useState<StrategicOutput | null>(null);

  const submit = async (followUpAction?: string) => {
    if (!form.message.trim()) {
      setError('Please paste a message before generating.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, followUpAction, currentOutput: output }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Unable to generate output.');
      }

      setOutput(data.output as StrategicOutput);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to generate output.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <div className="rounded-md border border-neutral-200 bg-white p-6 md:p-7">
        <h2 className="text-xl font-semibold md:text-2xl">Input</h2>

        <div className="mt-5 space-y-4">
          <label className="block text-sm font-medium text-neutral-900">
            Paste your message
            <textarea
              className="mt-1.5 min-h-44 w-full rounded-md border border-neutral-300 p-3 text-sm leading-relaxed outline-none transition focus:border-neutral-500"
              placeholder="Paste an email, paragraph, talking points, slide text, public statement, or draft language."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Audience"
              value={form.audience}
              options={audiences}
              onChange={(value) => setForm({ ...form, audience: value })}
            />
            <Select
              label="Communication mode"
              value={form.mode}
              options={modes}
              onChange={(value) => setForm({ ...form, mode: value })}
            />
            <Select
              label="Create as"
              value={form.outputFormat}
              options={formats}
              onChange={(value) => setForm({ ...form, outputFormat: value })}
            />
            <Select
              label="Emphasis optional"
              value={form.emphasis || emphasisOptions[0]}
              options={emphasisOptions}
              onChange={(value) => setForm({ ...form, emphasis: value })}
            />
          </div>

          <label className="block text-sm font-medium text-neutral-900">
            Goal or context optional
            <input
              className="mt-1.5 w-full rounded-md border border-neutral-300 p-3 text-sm outline-none transition focus:border-neutral-500"
              placeholder="Example: secure board approval, explain program changes, prepare for a funder meeting, respond to concerns."
              value={form.goalContext || ''}
              onChange={(e) => setForm({ ...form, goalContext: e.target.value })}
            />
          </label>
        </div>

        {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}

        <button
          onClick={() => submit()}
          disabled={loading}
          className="mt-5 rounded-md bg-[#1f1f1d] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Reviewing message...' : 'Generate strategic message'}
        </button>

        {/* Squarespace integration placeholder: add membership-gating checks here before allowing generation. */}
        {/* Squarespace embed placeholder: this component can be wrapped in an iframe-safe container if embedded in a members-only page. */}
      </div>

      <div>
        {output ? (
          <ToolOutput output={output} onFollowUp={submit} loading={loading} />
        ) : (
          <div className="rounded-md border border-neutral-200 bg-white p-6 text-sm text-neutral-600 md:p-7">
            Generated output will appear here.
          </div>
        )}
      </div>
    </div>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm font-medium text-neutral-900">
      {label}
      <select
        className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white p-3 text-sm outline-none transition focus:border-neutral-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
