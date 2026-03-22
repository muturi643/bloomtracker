import { Groq } from 'groq-sdk';
import { NextRequest, NextResponse } from 'next/server';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    // Validate request
    if (!req.body) {
      return NextResponse.json(
        { insight: 'Invalid request — please send habit data.' },
        { status: 400 }
      );
    }

    const { habits } = await req.json();

    if (!Array.isArray(habits) || habits.length === 0) {
      return NextResponse.json({
        insight: '🌱 Start logging habits to get personalized AI insights!',
      });
    }

    // Validate API key
    if (!process.env.GROQ_API_KEY) {
      console.error('GROQ_API_KEY not configured');
      return NextResponse.json(
        { insight: '⚠️ AI service not configured. Check your API keys.' },
        { status: 500 }
      );
    }

    const habitsText = habits
      .slice(0, 10) // Limit to first 10 habits to avoid token overflow
      .map((h: string, i: number) => `${i + 1}. ${h}`)
      .join('\n');

    const prompt = `You are a friendly personal growth coach with a spring/garden theme. Your tone is warm, encouraging, and motivational.

Analyze these user-logged habits and provide ONE short, personalized insight (2-3 sentences max). Make it specific to their habits, actionable, and themed around growth, blooming, or gardening metaphors. Use emojis sparingly.

Habits logged today:
${habitsText}

Provide your insight now:`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a supportive habit coach who celebrates user progress with garden-themed encouragement.',
        },
        { role: 'user', content: prompt },
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.7,
      max_tokens: 150,
      top_p: 1,
    });

    const insight =
      completion.choices[0]?.message?.content?.trim() ||
      '🌸 Keep growing! Your garden is taking beautiful shape. Every habit you log helps you flourish!';

    return NextResponse.json({ insight }, { status: 200 });
  } catch (error) {
    console.error('AI Insights API Error:', error);

    // Provide meaningful error messages
    if (error instanceof Error) {
      if (error.message.includes('401') || error.message.includes('Unauthorized')) {
        return NextResponse.json(
          { insight: '🔑 API key issue — check your GROQ_API_KEY configuration.' },
          { status: 401 }
        );
      }
      if (error.message.includes('429') || error.message.includes('rate limit')) {
        return NextResponse.json(
          { insight: '⏳ Too many requests — wait a moment and try again!' },
          { status: 429 }
        );
      }
    }

    // Generic fallback
    return NextResponse.json(
      {
        insight:
          '🌱 AI is resting right now. Try again in a moment or check your internet connection!',
      },
      { status: 500 }
    );
  }
}