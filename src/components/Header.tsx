import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-ind-dark text-white w-full shadow-md border-b-4 border-ind-red">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <Link className="text-2xl font-black tracking-widest" to="/">
          ШИН<span className="text-ind-red">-</span>СЕРВИС
        </Link>
        <nav className="hidden md:flex gap-8 font-medium">
          <Link to="/" className="hover:text-ind-red transition-colors">Главная</Link>
          <Link to="/services" className="hover:text-ind-red transition-colors">Услуги</Link>
          <Link to="/reviews" className="hover:text-ind-red transition-colors">Отзывы</Link>
          <Link to="/contacts" className="hover:text-ind-red transition-colors">Контакты</Link>
        </nav>
      </div>
    </header>
  );
}