import { Link } from "react-router-dom";

export default function Home() {
  const bgTires = "https://i.pinimg.com/1200x/0d/97/ef/0d97ef4b18f03cb3e6ccd22639cdc5fa.jpg";
  const redGloves = "https://i.pinimg.com/736x/c2/be/83/c2be83c5683188806894849f29f3b7c0.jpg";

  return (
    <div className="w-full">
      <div className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgTires})` }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl px-6 flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tighter uppercase">
            Профессиональный <br />
            <span className="text-ind-red">шиномонтаж</span>
          </h1>
          <p className="text-lg md:text-2xl text-ind-grey mb-12 max-w-2xl font-light">
            Быстро, качественно и с гарантией. Запишитесь на удобное время прямо сейчас.
          </p>

          <div className="bg-ind-dark/80 backdrop-blur-md border border-gray-600 p-8 rounded-sm max-w-4xl w-full flex flex-col md:flex-row gap-6 items-center justify-between shadow-2xl">
            <div className="text-left">
              <p className="text-white font-bold text-xl uppercase tracking-wider">Нужна помощь с колёсами?</p>
              <p className="text-ind-grey text-sm">Выберите услугу из нашего каталога</p>
            </div>
            <Link to="/services" className="bg-ind-red text-white px-10 py-4 rounded-sm font-bold uppercase tracking-wider hover:bg-[#8c0012] transition-colors w-full md:w-auto text-center">
              В каталог
            </Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 relative">
            <img
              src={redGloves}
              alt="Мастер меняет шину"
              className="rounded-sm shadow-2xl object-cover w-full h-[500px]"
            />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-ind-red -z-10"></div>
          </div>

          <div className="w-full md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-black text-ind-dark mb-6 uppercase tracking-tight">
              Заботимся о каждой <span className="text-ind-red">детали</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Мы используем только профессиональное оборудование и качественные материалы.
              Наши мастера имеют многолетний опыт работы с любыми типами автомобилей.
            </p>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-4 font-bold text-ind-dark text-lg">
                <span className="bg-ind-red text-white w-8 h-8 flex items-center justify-center rounded-sm">✓</span> Гарантия на все работы
              </li>
              <li className="flex items-center gap-4 font-bold text-ind-dark text-lg">
                <span className="bg-ind-red text-white w-8 h-8 flex items-center justify-center rounded-sm">✓</span> Современное оборудование
              </li>
            </ul>
            <Link to="/contacts" className="inline-block border-2 border-ind-dark text-ind-dark px-10 py-4 font-bold uppercase tracking-wider hover:bg-ind-dark hover:text-white transition-colors">
              Записаться
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}