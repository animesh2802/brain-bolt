// The structure of a single quiz question
export interface Question {
    id: string;
    difficulty: number; // Range 1-10
    prompt: string;
    choices: string[];
    correctAnswerHash: string; // For security, we don't send the plain answer to the client 
    tags?: string[];
}

// The real-time state of the user session
export interface UserState {
    userId: string;
    currentDifficulty: number;
    streak: number;
    maxStreak: number;
    totalScore: number;
    // This is our 'Stabilizer' to handle the ping-pong edge case 
    confidence: number;
    stateVersion: number; // For idempotency and consistency
    lastAnswerAt: number; // For streak decay logic
}

// The response structure for the /v1/quiz/answer API
export interface AnswerResponse {
    correct: boolean;
    newDifficulty: number;
    newStreak: number;
    scoreDelta: number;
    totalScore: number;
    stateVersion: number;
    leaderboardRankScore: number;
    leaderboardRankStreak: number;
}