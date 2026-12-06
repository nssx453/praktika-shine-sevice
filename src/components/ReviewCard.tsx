import { Review } from "../types";
export default function ReviewCard({ author, text, rating }: Review) {
  const initial = author.charAt(0).toUpperCase();

  return (
    <article className="bg-white p-6 shadow-md border-l-4 border-ind-red hover:-translate-y-1 hover:shadow-xl transition-all duration-300 relative overflow-hidden">
      <span className="absolute -top-4 -right-2 text-8xl text-ind-light font-serif leading-none select-none z-0">
        "
      </span>

      <div className="relative z-10 flex gap-4">
        <div className="w-12 h-12 bg-ind-dark text-white flex items-center justify-center font-black text-xl shrink-0">
          {initial}
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-black text-lg text-ind-dark uppercase tracking-tight">{author}</h3>
            <div className="text-ind-red tracking-widest text-sm">
              {"★".repeat(rating)}
              <span className="text-gray-200">{"★".repeat(5 - rating)}</span>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed text-sm">"{text}"</p>
        </div>
      </div>
    </article>
  );
}