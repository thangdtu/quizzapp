import { CheckCircle, XCircle } from "lucide-react";
import { Question } from "../types/quiz";

interface QuestionCardProps {
  question: Question;
  selectedAnswer: number | null;
  onAnswerSelect: (index: number) => void;
  totalQuestions: number;
  currentQuestion: number;
}
export default function QuestionCard({
  question,
  selectedAnswer,
  onAnswerSelect,
  totalQuestions,
  currentQuestion,
}: QuestionCardProps) {
  const getButtonClass = (index: number): string => {
    if (selectedAnswer === null) {
      return "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-md";
    }
    if (index === question.correct) return "border-emerald-400 bg-emerald-50 text-emerald-900 shadow-sm";
    if (selectedAnswer === index) return "border-red-400 bg-red-50 text-red-900 shadow-sm";
    return "border-slate-200 bg-slate-50 text-slate-400 opacity-60";
  };

  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  return (
    <div>
      <div className="mb-6">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">Câu hỏi</p>
            <h2 className="mt-1 text-lg font-black text-slate-800">
              {currentQuestion + 1}
              <span className="font-medium text-slate-400"> / {totalQuestions}</span>
            </h2>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-slate-200/70 bg-gradient-to-br from-slate-50 to-white p-5 sm:p-6">
        <p className="text-lg font-bold leading-7 text-slate-800 sm:text-xl">
          {question.question}
        </p>
      </div>

      <div className="grid gap-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => selectedAnswer === null && onAnswerSelect(index)}
            className={`group w-full rounded-2xl border p-4 text-left transition-all duration-300 ${getButtonClass(
              index
            )}`}
            disabled={selectedAnswer !== null}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm font-black text-slate-500 transition-colors group-hover:border-blue-200 group-hover:text-blue-600">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="flex-1 text-sm font-semibold leading-6 sm:text-base">{option}</span>
              {selectedAnswer !== null && index === question.correct && (
                <CheckCircle className="h-5 w-5 shrink-0 text-emerald-500" />
              )}
              {selectedAnswer === index && index !== question.correct && (
                <XCircle className="h-5 w-5 shrink-0 text-red-500" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
