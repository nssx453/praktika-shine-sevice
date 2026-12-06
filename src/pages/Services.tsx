import { useEffect, useState } from "react";
import ServiceCard from "../components/ServiceCard";
import { api } from "../api/api";
import { Service, Category } from "../types";

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState("");

  const headerBg = "https://i.pinimg.com/736x/22/4a/90/224a90c05dc1b4ac659e59eaf225f8cb.jpg";

  useEffect(() => {
    api.get<Category[]>("/categories").then(res => setCategories(res.data));
  }, []);

  useEffect(() => {
    const query = category ? `?category_id=${category}` : "";
    api.get<Service[]>(`/services${query}`)
      .then(res => setServices(res.data))
      .catch(console.error);
  }, [category]);

  return (
    <div className="w-full">
      <div className="relative py-20 border-b-4 border-ind-red ">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: `url(${headerBg})` }}
        >
          <div className="absolute inset-0 bg-ind-dark/65"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <p className="text-ind-grey font-bold tracking-widest uppercase mb-2 text-sm flex items-center gap-2">
              <span className="w-8 h-[2px] bg-ind-red"></span> Прайс-лист
            </p>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase drop-shadow-lg">
              Каталог услуг
            </h1>
          </div>
          <div className="w-full md:w-80 relative">
            <label className="text-white text-xs uppercase font-bold tracking-wider mb-2 block drop-shadow">
              Фильтр по категории
            </label>
            <div className="relative">
              <select
                className="w-full appearance-none bg-ind-dark/50 backdrop-blur-sm border-2 border-white/30 text-white p-4 pr-10 font-bold uppercase tracking-wide focus:outline-none focus:border-ind-red focus:bg-ind-dark transition-all cursor-pointer shadow-lg"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                <option value="" className="bg-white text-ind-dark font-bold">Все категории</option>
                {categories.map(item => (
                  <option key={item.id} value={item.id} className="bg-white text-ind-dark font-bold">
                    {item.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-20">
        {services.length === 0 ? (
          <p className="text-center text-gray-500 font-bold text-xl py-10">Загрузка услуг...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map(service => <ServiceCard key={service.id} {...service} />)}
          </div>
        )}
      </div>
      <div className="bg-ind-light border-t border-gray-200 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-ind-dark mb-4 uppercase tracking-tight">Не нашли нужную услугу?</h2>
          <p className="text-gray-600 mb-8 text-lg">Свяжитесь с нами, и мы подберем индивидуальное решение для вашего автомобиля.</p>
          <a href="/contacts" className="inline-block bg-ind-red text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-ind-dark transition-colors shadow-lg">
            Задать вопрос
          </a>
        </div>
      </div>
    </div>
  );
}