export type Category = {
    id: number;
    name: string
};

export type Service = {
    id: number;
    title: string;
    description: string;
    price: number;
    category_id: number
};

export type ServiceDetail = {
    title: string;
    description: string;
    price: number;
    category: string
};

export type Review = {
    id: number;
    author: string;
    text: string;
    rating: number
};

export type Inquiry = {
    id: number;
    name: string;
    phone: string;
    message: string;
    status: string
};

export type InquiryStatus = 'Новое' | 'Обработано';
