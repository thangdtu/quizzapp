import { RotateCcw, Trophy } from "lucide-react";

interface GameOverProps {
  onRestart: () => void;
  score: number;
  totalQuestions: number;
}
export default function GameOver({
  onRestart,
  score,
  totalQuestions,
}: GameOverProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  return (
    <div className="px-6 py-12 text-center sm:px-12">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 text-amber-500 ring-8 ring-amber-50/50">
        <Trophy className="h-10 w-10" strokeWidth={1.8} />
      </div>
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600">Hoàn thành</p>
      <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">Kết quả của bạn</h2>

      <div className="mx-auto mt-7 max-w-md rounded-[24px] border border-slate-200 bg-slate-50 p-6">
        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-[10px] border-white bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
          <div>
            <p className="text-3xl font-black">{percentage}%</p>
            <p className="mt-0.5 text-xs font-semibold text-blue-100">độ chính xác</p>
          </div>
        </div>
        <p className="mt-5 text-base text-slate-500">
          Trả lời đúng <strong className="text-slate-800">{score}</strong> trên{" "}
          <strong className="text-slate-800">{totalQuestions}</strong> câu
        </p>
      </div>

      <button
        onClick={onRestart}
        className="mt-7 inline-flex h-14 w-full max-w-xs items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 text-base font-bold text-white shadow-[0_16px_35px_-12px_rgba(37,99,235,0.75)] transition-all duration-300 hover:-translate-y-0.5"
      >
        <RotateCcw className="h-5 w-5" />
        Chơi lại
      </button>
    </div>
  );
}
