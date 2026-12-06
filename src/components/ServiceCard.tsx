import { Link } from "react-router-dom";
import { Service } from "../types";

export default function ServiceCard({ id, title, description, price }: Service) {
  return (
    <article className="group bg-white p-8 border-t-4 border-ind-dark hover:border-ind-red shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between">
      <div>
        <h3 className="text-2xl font-black text-ind-dark mb-4 uppercase tracking-tight group-hover:text-ind-red transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 mb-8 line-clamp-3 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mt-auto">
        <div className="mb-6">
          <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Стоимость</p>
          <strong className="text-3xl font-black text-ind-red">{price} ₽</strong>
        </div>

        <Link
          to={`/services/${id}`}
          className="flex items-center justify-between w-full bg-ind-light p-4 font-bold text-sm uppercase tracking-wider group-hover:bg-ind-dark group-hover:text-white transition-colors"
        >
          Подробнее
          <span className="text-xl leading-none transform group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </div>
    </article>
  );
}