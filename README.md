![alt text](<Grow app.png>)

# BloomTracker: Habit Garden with AI 🌱

[![Vercel](https://img.shields.io/badge/Vercel-Deployed-brightgreen)](https://bloomtracker.vercel.app) [![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC)](https://tailwindcss.com/) [![Groq AI](https://img.shields.io/badge/Groq_AI-Llama3.1-ff6600)](https://groq.com/)

**Watch your daily habits bloom into a vibrant digital garden — powered by real-time AI insights that help you grow personally.**

BloomTracker turns habit tracking into a joyful, visual experience. Log your habits, see your virtual garden thrive with animated plants, flowers, and even a fluttering butterfly as you build consistency. AI (powered by Groq's ultra-fast Llama 3.1) analyzes your habits and delivers personalized, motivational insights with a spring/garden theme.

Built for **Code Spring 2026** hackathon — a sprint-style MVP that combines creativity, animation, and cutting-edge AI.

[Live Demo](https://bloomtracker.vercel.app)

## Features

- **Dynamic Garden Visualization**: Progressive growth based on daily consistency — central plant stretches, flowers bloom, extra flora appears, sun bounces, butterfly flutters (Framer Motion animations).
- **Daily Streaks & Wilt Motivation**: Tracks consecutive days; garden wilts (fade + grayscale) if you miss one — log today to revive!
- **Habit Logging & Persistence**: Dated entries with localStorage (cross-session saving).
- **Real AI Insights**: Instant, personalized advice from Groq's Llama 3.1-8B-Instant — themed as a friendly garden coach.
- **Responsive UI**: Beautiful Tailwind styling with spring-green theme, cards, gradients, and shadows.
- **PWA Support**: Installable on mobile/desktop ("Add to Home Screen") via manifest and meta tags.
- **Earned Progress**: 15% per unique day (max 100%) — rewards consistency over quantity.

## Tech Stack

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **AI**: Groq SDK (Llama 3.1-8B-Instant via serverless API route)
- **Date Logic**: date-fns
- **State & Persistence**: React hooks + localStorage
- **Fonts**: Inter (optimized via next/font)
- **Deployment**: Vercel
- **PWA**: Manual manifest + meta tags (installable app)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Groq API key (free at [console.groq.com](https://console.groq.com/keys))

### Installation

1. Clone the repo
   ```bash
   git clone https://github.com/muturi643/bloomtracker.git
   cd bloomtracker

2. Install dependenciesBash
   npm install
   # or
   yarn install

3. Add your Groq API key
   Create .env.local in the root:textGROQ_API_KEY=gsk_your_key_here


4. ## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
