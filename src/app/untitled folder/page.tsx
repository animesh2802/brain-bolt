import React from 'react';
import Link from 'next/link';

interface LeaderboardEntry {
    userId: string;
    value: number;
}

async function getLeaderboardData() {
    // Use a full URL for server-side fetching in Next.js
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    // fetch with { cache: 'no-store' } ensures this is dynamic SSR
    const res = await fetch(`${baseUrl}/api/leaderboard`, { cache: 'no-store' });

    if (!res.ok) return { topScores: [], topStreaks: [] };
    return res.json();
}

export default async function LeaderboardPage() {
    const data = await getLeaderboardData();

    return (
        <main className="min-h-screen bg-black text-white p-8">
            <div className="max-w-4xl mx-auto">
                <header className="flex justify-between items-center mb-12">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        BrainBolt Rankings
                    </h1>
                    <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">
                        ← Back to Quiz
                    </Link>
                </header>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Total Score Section */}
                    <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                            <span>🏆</span> Top Total Scores
                        </h2>
                        <div className="space-y-4">
                            {data.topScores.map((user: LeaderboardEntry, index: number) => (
                                <div key={user.userId} className="flex justify-between items-center p-3 rounded-lg bg-slate-800/50 border border-slate-700">
                                    <span className="text-slate-400 font-mono w-6">{index + 1}.</span>
                                    <span className="flex-1 font-medium truncate px-2">{user.userId}</span>
                                    <span className="text-blue-400 font-bold">{user.value.toLocaleString()}</span>
                                </div>
                            ))}
                            {data.topScores.length === 0 && <p className="text-slate-500 italic">No rankings yet.</p>}
                        </div>
                    </section>

                    {/* Max Streak Section */}
                    <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                            <span>🔥</span> Highest Streaks
                        </h2>
                        <div className="space-y-4">
                            {data.topStreaks.map((user: LeaderboardEntry, index: number) => (
                                <div key={user.userId} className="flex justify-between items-center p-3 rounded-lg bg-slate-800/50 border border-slate-700">
                                    <span className="text-slate-400 font-mono w-6">{index + 1}.</span>
                                    <span className="flex-1 font-medium truncate px-2">{user.userId}</span>
                                    <span className="text-orange-400 font-bold">{user.value}🔥</span>
                                </div>
                            ))}
                            {data.topStreaks.length === 0 && <p className="text-slate-500 italic">No rankings yet.</p>}
                        </div>
                    </section>
                </div>

                <footer className="mt-12 text-center text-slate-500 text-xs">
                    Live updates powered by Redis Strong Consistency
                </footer>
            </div>
        </main>
    );
}