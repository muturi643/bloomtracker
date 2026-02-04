import { Groq } from 'groq-sdk';
import { NextRequest } from 'next/server';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { habits } = await req.json();

    if (!habits || habits.length === 0) {
      return new Response(JSON.stringify({ insight: "Start logging habits to get personalized AI insights! 🌱" }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const habitsText = habits.map((h: string, i: number) => `${i + 1}. ${h}`).join('\n');

    const prompt = `You are a friendly personal growth coach with a spring/garden theme.
Analyze these user-logged habits and give ONE short, encouraging, personalized insight (2-3 sentences max).
Make it motivational and specific to their habits. Use emojis sparingly.

Habits:
${habitsText}

Insight:`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.1-8b-instant', // fast & free-tier friendly
      temperature: 0.7,
      max_tokens: 150,
    });

    const insight = completion.choices[0]?.message?.content?.trim() || "Keep growing! Your garden is taking shape. 🌸";

    return new Response(JSON.stringify({ insight }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Groq API error:', error);
    return new Response(JSON.stringify({ insight: "AI is resting... try again soon! 🌿" }), { status: 500 });
  }
}