import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api/api";
import { ServiceDetail as ServiceDetailType } from "../types";

export default function ServiceDetail() {
  const { id } = useParams();
  const [service, setService] = useState<ServiceDetailType | null>(null);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await api.get<ServiceDetailType>(`/services/${id}`);
        setService(res.data);
      } catch (error) {
        console.error("Ошибка при загрузке услуги:", error);
      }
    };
    fetchService();
  }, [id]);

  if (!service) return <p className="text-center mt-20 text-xl font-bold uppercase">Загрузка...</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <Link to="/services" className="text-ind-dark font-bold uppercase text-sm hover:text-ind-red mb-8 inline-block transition-colors">
        ← Назад к услугам
      </Link>

      <section className="bg-white p-10 md:p-16 shadow-2xl border-t-8 border-ind-red">
        <span className="bg-ind-light text-ind-dark px-4 py-1.5 text-sm font-bold uppercase tracking-wider mb-6 inline-block">
          {service.category}
        </span>
        <h1 className="text-4xl md:text-6xl font-black mb-6 text-ind-dark uppercase tracking-tighter">{service.title}</h1>
        <p className="text-xl text-gray-600 mb-12 leading-relaxed">{service.description}</p>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-gray-200 gap-6">
          <h2 className="text-5xl font-black text-ind-dark">{service.price} ₽</h2>
          <Link className="w-full sm:w-auto bg-ind-dark text-white px-10 py-5 font-black uppercase tracking-wider text-lg hover:bg-ind-red transition-colors" to="/contacts">
            Записаться
          </Link>
        </div>
      </section>
    </div>
  );
}