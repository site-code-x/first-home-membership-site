import { StrategicOutput } from './types';

export function outputToText(output: StrategicOutput): string {
  return [
    'Suggested Version',
    output.suggestedVersion,
    '',
    'Talking Points',
    ...output.talkingPoints.map((point) => `- ${point}`),
    '',
    'Full Output',
    JSON.stringify(output, null, 2),
  ].join('\n');
}

export function downloadText(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
