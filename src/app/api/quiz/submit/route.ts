import { NextResponse } from 'next/server';
import redis from '@/lib/redis';
import { QUESTIONS_SEED } from '@/constants/questions';
import { updateQuizState } from '@/lib/quizLogic';

export async function POST(request: Request) {
    try {
        const { userId, questionId, answer, stateVersion } = await request.json();

        // 1. Fetch current state from Redis
        const cached = await redis.get(`user:${userId}`);

        // Fallback: If session is lost (e.g., Redis restart), re-initialize to avoid 404
        let state = cached ? JSON.parse(cached) : {
            userId,
            currentDifficulty: 1,
            totalScore: 0,
            confidence: 0,
            stateVersion: 1
        };

        // 2. Idempotency Check: Blocks the 'double-click' from processing twice
        if (state.stateVersion !== stateVersion) {
            return NextResponse.json({ error: "Stale state version", state }, { status: 409 });
        }

        const question = QUESTIONS_SEED.find(q => q.id === questionId);
        if (!question) return NextResponse.json({ error: "Invalid question" }, { status: 404 });

        // 3. Check correctness (Case-insensitive)
        const isCorrect = answer.trim().toLowerCase() === question.correctAnswerHash.trim().toLowerCase();

        // 4. Update state with your 10-point fixed logic
        const newState = updateQuizState(state, isCorrect, question.difficulty);

        // 5. Strong Consistency: Save to Redis before responding
        await redis.set(`user:${userId}`, JSON.stringify(newState));
        // Update global leaderboard
        await redis.zadd('leaderboard:score', newState.totalScore, userId);

        return NextResponse.json(newState);
    } catch (error) {
        console.error("Submission Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}