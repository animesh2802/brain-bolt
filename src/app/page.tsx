'use client';
import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/Button';

export default function QuizPage() {
  const [userId, setUserId] = useState("");
  const userIdRef = useRef("");
  const [question, setQuestion] = useState<any>(null);
  const questionRef = useRef<any>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  // Extended stats to include streak tracking
  const [stats, setStats] = useState({
    score: 0,
    difficulty: 1,
    version: 1,
    streak: 0,
    maxStreak: 0
  });

  const [feedback, setFeedback] = useState<{ choice: string, isCorrect: boolean } | null>(null);

  useEffect(() => {
    const id = localStorage.getItem('quiz_user_id') || `user_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('quiz_user_id', id);
    setUserId(id);
    userIdRef.current = id;
    fetchNext(id);
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch('/api/leaderboard');
      const data = await res.json();
      setLeaderboard(data);
    } catch (err) {
      console.error("Leaderboard fetch failed", err);
    }
  };

  const fetchNext = async (id = userIdRef.current) => {
    const res = await fetch(`/api/quiz/next?userId=${id}`);
    const data = await res.json();
    setQuestion(data);
    questionRef.current = data;
    // Sync version and difficulty from server
    setStats(s => ({ ...s, version: data.stateVersion, difficulty: data.difficulty }));
    setFeedback(null);
  };

  const handleAnswer = async (choice: string) => {
    if (feedback || !questionRef.current) return;

    const res = await fetch('/api/quiz/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: userIdRef.current,
        questionId: questionRef.current.id,
        answer: choice,
        stateVersion: stats.version
      })
    });

    const result = await res.json();
    if (!res.ok) return;

    const isCorrect = result.totalScore > stats.score;
    setFeedback({ choice, isCorrect });

    setTimeout(() => {
      setStats({
        score: result.totalScore,
        difficulty: result.currentDifficulty,
        version: result.stateVersion,
        streak: result.streak,
        maxStreak: result.maxStreak
      });
      fetchNext(userIdRef.current);
      fetchLeaderboard(); // Refresh leaderboard after each answer
    }, 1000);
  };

  if (!question) return <div className="p-10 text-white font-mono">Loading Session...</div>;

  return (
    <main className="min-h-screen bg-black text-white p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
      {/* QUIZ SECTION */}
      <div className="md:col-span-2 flex flex-col items-center">
        <div className="w-full max-w-md bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-2xl">
          <div className="flex justify-between mb-8 text-[10px] font-mono text-blue-400 uppercase tracking-tighter">
            <span>Score: {stats.score}</span>
            <span>Streak: {stats.streak} 🔥</span>
            <span>Max: {stats.maxStreak}</span>
            <span>Lvl: {stats.difficulty}</span>
          </div>

          <h2 className="text-xl mb-10 leading-relaxed font-medium">{question.prompt}</h2>

          <div className="grid gap-4">
            {question.choices.map((c: string) => {
              const isSelected = feedback?.choice === c;
              const style = isSelected
                ? (feedback?.isCorrect ? 'bg-green-600 border-green-400' : 'bg-red-600 border-red-400')
                : 'border-slate-700 hover:bg-slate-800';

              return (
                <Button
                  key={c}
                  variant="outline"
                  className={`py-6 justify-start px-4 transition-all duration-300 ${style}`}
                  onClick={() => handleAnswer(c)}
                  disabled={!!feedback}
                >
                  {c}
                </Button>
              );
            })}
          </div>

          {feedback && (
            <div className={`mt-6 text-center font-bold font-mono text-sm animate-pulse ${feedback.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
              {feedback.isCorrect ? "CORRECT +10" : "INCORRECT"}
            </div>
          )}
        </div>
      </div>

      {/* LEADERBOARD SECTION */}
      <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 h-fit">
        <h3 className="text-blue-400 font-mono text-xs uppercase mb-4 tracking-widest">Global Leaderboard</h3>
        <div className="space-y-3">
          {leaderboard.map((user, index) => (
            <div key={user.userId} className="flex justify-between text-sm border-b border-slate-800 pb-2">
              <span className="text-slate-400">
                {index + 1}. {user.userId === userId ? "You" : user.userId.split('_')[0]}
              </span>
              <span className="font-mono text-white">{user.score} pts</span>
            </div>
          ))}
          {leaderboard.length === 0 && <p className="text-slate-600 text-xs">No entries yet.</p>}
        </div>
      </div>
    </main>
  );
}