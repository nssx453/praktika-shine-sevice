import { useEffect, useState } from "react";
import { api } from "../api/api";
import { Inquiry, InquiryStatus } from "../types";

export default function Admin() {
    const [inquiries, setInquiries] = useState<Inquiry[]>([]);
    const [msg, setMsg] = useState("");

    const load = () => api.get<Inquiry[]>("/inquiries").then(res => setInquiries(res.data));

    useEffect(() => {
        load().catch(console.error);
    }, []);

    async function updateStatus(id: number, newStatus: InquiryStatus) {
        try {
            await api.patch(`/inquiries/${id}`, { status: newStatus });
            setMsg("Статус успешно обновлен!");
            load();
        } catch {
            setMsg("Ошибка при обновлении. Проверьте сервер.");
        }
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-black text-ind-dark uppercase">Панель менеджера</h1>
                {msg && <span className="text-sm font-bold text-ind-red">{msg}</span>}
            </div>

            {inquiries.length === 0 ? (
                <p className="text-gray-500 font-bold">Заявок пока нет...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {inquiries.map(item => (
                        <div key={item.id} className="bg-white p-6 shadow-md border-l-4 border-ind-dark flex flex-col">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-lg">{item.name}</h3>
                                <span className={`px-2 py-1 text-xs font-bold uppercase ${item.status === 'Новое' ? 'bg-ind-red text-white' : 'bg-green-100 text-green-800'}`}>
                                    {item.status}
                                </span>
                            </div>

                            <p className="text-sm font-bold text-gray-500 mb-4">{item.phone}</p>
                            <p className="text-gray-700 mb-6 flex-grow">{item.message}</p>

                            {item.status === 'Новое' && (
                                <button onClick={() => updateStatus(item.id, 'Обработано')}
                                    className="w-full bg-ind-dark text-white p-2 font-bold text-sm uppercase hover:bg-ind-red transition-colors"
                                >
                                    Обработать
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}