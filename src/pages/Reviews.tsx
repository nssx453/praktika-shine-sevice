import { FormEvent, useEffect, useState } from "react";
import ReviewCard from "../components/ReviewCard";
import { api } from "../api/api";
import { Review } from "../types";

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [errorMsg, setErrorMsg] = useState("");

  const headerBg = "https://i.pinimg.com/736x/86/5e/fe/865efe9424eb4f784abadfb8f3644efc.jpg";

  const load = () => api.get<Review[]>("/reviews").then(res => setReviews(res.data));
  useEffect(() => { load().catch(console.error); }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (author.trim().length < 2) {
      setErrorMsg("Имя должно содержать минимум 2 символа.");
      return;
    }
    if (text.trim().length < 5) {
      setErrorMsg("Текст отзыва должен содержать минимум 5 символов.");
      return;
    }

    try {
      await api.post("/reviews", { author, text, rating });
      setAuthor(""); setText(""); setRating(5);
      await load();
    } catch (error: any) {
      console.error(error);
      if (error.response && error.response.data && error.response.data.detail) {
        setErrorMsg(`Ошибка сервера: ${error.response.data.detail[0].msg}`);
      } else {
        setErrorMsg("Ошибка при отправке отзыва. Проверьте сервер.");
      }
    }
  }

  const inputStyles = "w-full p-4 bg-ind-light border-2 border-transparent focus:border-ind-red focus:bg-white focus:outline-none transition-all text-ind-dark font-medium placeholder-gray-400";

  return (
    <div className="w-full">
      <div className="relative border-b-4 border-ind-red bg-ind-dark flex flex-col-reverse md:flex-row overflow-hidden h-auto md:h-[400px]">
        <div className="relative z-10 w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <p className="text-ind-grey font-bold tracking-widest uppercase mb-3 text-sm flex items-center gap-2">
            <span className="w-8 h-[2px] bg-ind-red"></span> Мнения
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter uppercase drop-shadow-2xl">
            Отзывы <br className="hidden md:block" /> клиентов
          </h1>
          <p className="text-gray-400 mt-4 text-sm md:text-base max-w-sm">
            Мы гордимся своей репутацией. Читайте реальные отзывы наших клиентов или оставьте свой.
          </p>
        </div>
        <div className="w-full md:w-1/2 h-[250px] md:h-full relative">
          <img src={headerBg} alt="Шиномонтаж" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-ind-dark via-transparent to-transparent hidden md:block"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-ind-dark via-transparent to-transparent md:hidden"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <form className="bg-white p-8 shadow-xl border-t-4 border-ind-dark sticky top-28" onSubmit={submit}>
              <h2 className="text-2xl font-black mb-6 text-ind-dark uppercase tracking-tight">Оставить отзыв</h2>

              {/* Вывод сообщения об ошибке */}
              {errorMsg && (
                <div className="mb-4 p-3 bg-red-50 border-l-4 border-ind-red text-ind-red text-sm font-bold">
                  {errorMsg}
                </div>
              )}

              <div className="flex flex-col gap-5">
                <input className={inputStyles} placeholder="Ваше имя" value={author} onChange={e => setAuthor(e.target.value)} required />
                <textarea className={`${inputStyles} min-h-[140px] resize-none`} placeholder="Поделитесь впечатлениями о сервисе..." value={text} onChange={e => setText(e.target.value)} required />
                <div>
                  <label className="font-bold text-xs uppercase tracking-wider text-gray-500 mb-2 block">Ваша оценка:</label>
                  <div className="relative">
                    <select className={`${inputStyles} appearance-none cursor-pointer`} value={rating} onChange={e => setRating(Number(e.target.value))}>
                      {[5, 4, 3, 2, 1].map(n => (
                        <option key={n} value={n} className="bg-white text-ind-dark font-bold">{n} звёзд</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-ind-dark">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>
                <button className="mt-2 bg-ind-red text-white p-4 font-black uppercase tracking-widest hover:bg-[#5a000b] transition-colors shadow-lg">Отправить</button>
              </div>
            </form>
          </div>
          <div className="lg:col-span-8">
            {reviews.length === 0 ? (
              <div className="bg-white p-10 text-center border border-gray-200">
                <p className="text-gray-500 font-bold text-lg">Пока нет отзывов. Будьте первым!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 auto-rows-max">
                {reviews.map(review => <ReviewCard key={review.id} {...review} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}