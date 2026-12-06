import { FormEvent, useState } from "react";
import { api } from "../api/api";

export default function Contacts() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; message?: string }>({});

  const bgImg = "https://i.pinimg.com/1200x/15/44/e8/1544e811711bb76bc818f53395b56c23.jpg";

  const validate = () => {
    const newErrors: { name?: string; phone?: string; message?: string } = {};
    if (name.trim().length < 2) newErrors.name = "Имя должно содержать минимум 2 символа";
    else if (name.length > 60) newErrors.name = "Имя слишком длинное";

    const phoneRegex = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/;
    if (!phoneRegex.test(phone)) newErrors.phone = "Введите корректный номер телефона";
    else if (phone.length < 5 || phone.length > 30) newErrors.phone = "Номер телефона должен быть от 5 до 30 символов";

    if (message.trim().length < 5) newErrors.message = "Сообщение должно содержать минимум 5 символов";
    else if (message.length > 500) newErrors.message = "Сообщение не должно превышать 500 символов";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    setResult("");
    if (!validate()) return;

    try {
      await api.post("/inquiries", { name, phone, message });
      setResult("Заявка отправлена! Мы свяжемся с вами в ближайшее время.");
      setName(""); setPhone(""); setMessage(""); setErrors({});
    } catch {
      setResult("Ошибка. Проверьте соединение с сервером.");
    }
  }

  const baseInputStyles = "w-full p-4 bg-ind-light border-2 focus:bg-white focus:outline-none transition-all text-ind-dark font-medium placeholder-gray-400";
  const getInputStyles = (fieldError?: string) => `${baseInputStyles} ${fieldError ? "border-ind-red focus:border-ind-red" : "border-transparent focus:border-ind-dark"}`;

  return (
    <div className="w-full flex flex-col md:flex-row min-h-[calc(100vh-160px)] border-t-8 border-ind-red">
      <div className="relative w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center grayscale" style={{ backgroundImage: `url(${bgImg})` }}>
          <div className="absolute inset-0 bg-ind-dark/85 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-ind-dark via-ind-dark/50 to-transparent"></div>
        </div>
        <div className="relative z-10 text-white max-w-xl">
          <p className="text-ind-red font-bold tracking-widest uppercase mb-4 text-sm flex items-center gap-2">
            <span className="w-8 h-[2px] bg-ind-red"></span> Шин-Сервис
          </p>
          <h1 className="text-5xl md:text-6xl font-black mb-6 uppercase tracking-tighter drop-shadow-lg">
            Связаться <br /> с нами
          </h1>
          <p className="text-gray-300 mb-12 text-lg leading-relaxed">
            Оставьте заявку, и наш специалист перезвонит вам для уточнения деталей. Мы работаем без выходных
          </p>
          <div className="space-y-6 font-bold text-lg">
            <div className="flex items-center gap-4">
              <span>г. Ростов, ул. Текучева, 12</span>
            </div>
            <div className="flex items-center gap-4">
              <span>+7 (999) 123-45-67</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/2 bg-white flex flex-col justify-center p-8 md:p-16">
        <div className="w-full max-w-md mx-auto">
          <h2 className="text-3xl font-black text-ind-dark mb-8 uppercase tracking-tight">Оставить заявку</h2>
          <form className="flex flex-col gap-5" onSubmit={submit} noValidate>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Ваше имя</label>
              <input className={getInputStyles(errors.name)} placeholder="Иван Иванов" value={name} onChange={e => { setName(e.target.value); if (errors.name) setErrors({ ...errors, name: undefined }); }} />
              {errors.name && <p className="text-ind-red text-xs font-bold mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Телефон</label>
              <input className={getInputStyles(errors.phone)} placeholder="+7 (999) 123-45-67" type="tel" value={phone} onChange={e => { setPhone(e.target.value); if (errors.phone) setErrors({ ...errors, phone: undefined }); }} />
              {errors.phone && <p className="text-ind-red text-xs font-bold mt-1">{errors.phone}</p>}
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Сообщение</label>
              <textarea className={`${getInputStyles(errors.message)} min-h-[120px] resize-none`} placeholder="Какая услуга вас интересует?" value={message} onChange={e => { setMessage(e.target.value); if (errors.message) setErrors({ ...errors, message: undefined }); }} />
              {errors.message && <p className="text-ind-red text-xs font-bold mt-1">{errors.message}</p>}
            </div>
            <button type="submit" className="mt-4 bg-ind-red text-white p-5 font-black text-lg uppercase tracking-widest hover:bg-[#5a000b] transition-colors shadow-xl">Отправить заявку</button>
            {result && <p className={`mt-2 font-bold text-center ${result.includes('Ошибка') ? 'text-ind-red' : 'text-green-600'}`}>{result}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}