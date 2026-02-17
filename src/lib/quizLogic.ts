import { UserState } from "@/types/quiz";

export const updateQuizState = (
    currentState: UserState,
    isCorrect: boolean,
    questionDifficulty: number
): UserState => {
    let { currentDifficulty, totalScore, confidence, stateVersion, streak, maxStreak } = currentState;

    if (isCorrect) {
        totalScore += 10;
        streak++; // Increment current streak
        maxStreak = Math.max(streak, maxStreak); // Update max streak
        confidence++;

        if (confidence >= 1 && currentDifficulty < 5) {
            currentDifficulty++;
            confidence = 0;
        }
    } else {
        streak = 0; // Reset current streak on wrong answer
        confidence = 0;
        if (currentDifficulty > 1) {
            currentDifficulty--;
        }
    }

    return {
        ...currentState,
        currentDifficulty,
        totalScore,
        confidence,
        streak,
        maxStreak,
        stateVersion: stateVersion + 1
    };
};