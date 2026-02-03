import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-5xl md:text-7xl font-bold text-green-800 mb-8">
        BloomTracker
      </h1>
      <p className="text-lg md:text-2xl max-w-3xl mb-12 text-gray-700">
        Watch your habits bloom into a beautiful digital garden.<br />
        AI-powered insights help you grow personally.
      </p>
      <Link href="/dashboard">
        <button className="px-12 py-6 text-2xl font-semibold text-white bg-green-600 rounded-2xl hover:bg-green-700 transition shadow-2xl">
          Start Growing 🌱
        </button>
      </Link>
    </main>
  );
}