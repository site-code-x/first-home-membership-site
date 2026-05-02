import { NextResponse } from 'next/server';
import { buildUserPrompt, JSON_SCHEMA_PROMPT, SYSTEM_PROMPT } from '@/lib/prompts';
import { StrategicOutput, ToolInput } from '@/lib/types';

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ToolInput;

    if (!body.message?.trim()) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OPENAI_API_KEY is not configured on the server.' },
        { status: 500 },
      );
    }

    const response = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        temperature: 0.4,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: buildUserPrompt(body) },
          { role: 'user', content: JSON_SCHEMA_PROMPT },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.error?.message || 'OpenAI request failed.' },
        { status: response.status },
      );
    }

    const content = data?.choices?.[0]?.message?.content;
    if (!content) {
      return NextResponse.json({ error: 'No model output received.' }, { status: 500 });
    }

    try {
      const parsed = JSON.parse(content) as StrategicOutput;
      return NextResponse.json({ output: parsed });
    } catch {
      return NextResponse.json(
        {
          error:
            'The generated response could not be parsed into the required structured JSON. Please try again.',
        },
        { status: 500 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Server error.' },
      { status: 500 },
    );
  }
}
