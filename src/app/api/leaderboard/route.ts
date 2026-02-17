import { NextResponse } from 'next/server';
import redis from '@/lib/redis';

export async function GET() {
    try {
        // Fetches top 10 users by score using Redis ZREVRANGE
        const topScores = await redis.zrevrange('leaderboard:score', 0, 9, 'WITHSCORES');

        const rankings = [];
        for (let i = 0; i < topScores.length; i += 2) {
            rankings.push({
                userId: topScores[i],
                score: parseInt(topScores[i + 1], 10)
            });
        }

        return NextResponse.json(rankings);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch leaderboard" }, { status: 500 });
    }
}