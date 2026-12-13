import { useState } from "react";
import GameOver from "./components/game-over";
import QuestionCard from "./components/question-card";
import StartScreen from "./components/start-screen";
import { GameState, Question } from "./types/quiz";
import { QUESTIONS } from "./data/questions";

const shuffleQuestions = (questions: Question[]): Question[] => {
  const shuffled = [...questions];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
};

function App() {
  const [gameState, setGameState] = useState<GameState>("start");
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>(QUESTIONS);

  // useEffect(() => {
  //   let timer: number;
  //   if (gameState === "playing" && timeLeft > 0) {
  //     timer = setInterval(() => {
  //       setTimeLeft((prev) => prev - 1);
  //     }, 1000);
  //   } else if (timeLeft === 0 && gameState === "playing") {
  //     setGameState("end");
  //   }
  //   return () => clearInterval(timer);
  // }, [timeLeft, gameState]);

  const handleStart = () => {
    setQuizQuestions(shuffleQuestions(QUESTIONS));
    setGameState("playing");
    setScore(0);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
  };

  const handleAnswer = (index: number): void => {
    setSelectedAnswer(index);
    const isCorrect = index === quizQuestions[currentQuestion].correct;

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
        setSelectedAnswer(null);
      } else {
        setGameState("end");
      }
    }, 5000);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4f7fb] px-4 py-6 text-slate-900 sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-200/50 blur-3xl" />
        <div className="absolute -bottom-32 right-[-6rem] h-96 w-96 rounded-full bg-indigo-200/50 blur-3xl" />
        <div className="absolute left-1/2 top-10 h-44 w-44 -translate-x-1/2 rounded-full bg-cyan-100/60 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] max-w-5xl items-center justify-center sm:min-h-[calc(100vh-5rem)]">
        <section className="w-full overflow-hidden rounded-[28px] border border-white/80 bg-white/85 shadow-[0_24px_80px_-28px_rgba(30,64,175,0.28)] backdrop-blur-xl">
          {gameState === "start" && <StartScreen onStart={handleStart} />}
          {gameState === "playing" && (
            <div className="p-5 sm:p-8 lg:p-10">
            <QuestionCard
              question={quizQuestions[currentQuestion]}
              onAnswerSelect={handleAnswer}
              selectedAnswer={selectedAnswer}
              totalQuestions={quizQuestions.length}
              currentQuestion={currentQuestion}
            />
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3">
                <span className="text-sm font-medium text-slate-500">Điểm hiện tại</span>
                <span className="rounded-full bg-blue-600 px-3 py-1 text-sm font-bold text-white shadow-sm shadow-blue-200">
                  {score}/{quizQuestions.length}
                </span>
              </div>
            </div>
          )}
          {gameState === "end" && (
            <GameOver
              score={score}
              totalQuestions={quizQuestions.length}
              onRestart={handleStart}
            />
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
