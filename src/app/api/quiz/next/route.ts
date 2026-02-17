import { NextResponse } from 'next/server';
import redis from '@/lib/redis';
import { QUESTIONS_SEED } from '@/constants/questions';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    const cached = await redis.get(`user:${userId}`);
    const state = cached ? JSON.parse(cached) : { currentDifficulty: 1, stateVersion: 1 };

    // Filter questions by level
    const available = QUESTIONS_SEED.filter(q => q.difficulty === state.currentDifficulty);

    // Randomize the selection within the difficulty pool
    const question = available[Math.floor(Math.random() * available.length)];

    return NextResponse.json({
        id: question.id,
        prompt: question.prompt,
        choices: question.choices,
        stateVersion: state.stateVersion,
        difficulty: state.currentDifficulty
    });
}