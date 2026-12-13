import { Play, Shuffle, Trophy } from "lucide-react";

interface StartScreenProps {
  onStart: () => void;
}
export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="relative px-6 py-10 text-center sm:px-12 sm:py-14">
      <div className="mx-auto mb-7 h-40 w-40 overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-blue-600 to-indigo-600 shadow-[0_18px_45px_-12px_rgba(37,99,235,0.55)]">
         <img
      src="https://scontent.fdad3-6.fna.fbcdn.net/v/t1.6435-9/82793938_2916595921899974_2146627553643724800_n.jpg?stp=dst-jpg_tt6&cstp=mx640x640&ctp=s640x640&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeG_6wzm_m8ZR9Jt5CuwTUWSsL73u3MrSaOwvve7cytJo0RwtI0kc24qv0qYZt186ZQzTMJSPYBoBiMCPcDT-dDw&_nc_ohc=MdRz1jfFgAAQ7kNvwFRbVJ9&_nc_oc=Adr3GZUon44NYYnZmyUe-Z5gaJAzheyPw90JK-TmGpCsUZ9_pMYRGcKvDEzjmYhk8252EwAZQyS50NizCeLjdhWJ&_nc_zt=23&_nc_ht=scontent.fdad3-6.fna&_nc_gid=aWIvUPxhGuEaCehLbcaPxw&_nc_ss=7b3a8&oh=00_AQVS6fwI-S9W6W4uQHRjJ5QrIeOkFqFlaSinV-mtsL23mA&oe=6B4636E2"
      alt="anhthang"
      className="h-full w-full rounded-full object-cover"
    />
      </div>

      <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-blue-600">
        Ôn luyện kiến thức cùng anh
      </p>
      <h1 className="mx-auto max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
        Kinh tế Chính trị
        <span className="block text-blue-600">Mác - Lênin</span>
      </h1>

      <div className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-3">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 text-left">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <Shuffle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Chế độ</p>
            <p className="text-sm font-bold text-slate-700">Ngẫu nhiên</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 text-left">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Mục tiêu</p>
            <p className="text-sm font-bold text-slate-700">Qua môn</p>
          </div>
        </div>
      </div>

      <button
        onClick={onStart}
        className="group mt-8 inline-flex h-14 w-full max-w-xs items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 text-base font-bold text-white shadow-[0_16px_35px_-12px_rgba(37,99,235,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-12px_rgba(37,99,235,0.85)] active:translate-y-0"
      >
        <Play className="h-5 w-5 fill-current transition-transform group-hover:scale-110" />
        Bắt đầu làm bài
      </button>
    </div>
  );
}
