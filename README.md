# Веб-приложение «Шиномонтаж» (Вариант 102)

Учебный прототип по УП05: каталог услуг шиномонтажа, форма обратной связи
и рабочее место администратора.

- Студент: Шевченко Анастасия Михайловна
- Группа: ИСП9-Kh34
- Специальность: 09.02.07 Информационные системы и программирование
- Репозиторий: https://github.com/nssx453/praktika-shine-sevice.git

## Демо (развёрнуто на Render)

- Сайт: https://shin-service-frontend.onrender.com/
- API (Swagger UI): https://shin-service-backend.onrender.com/docs
- Админ-панель: https://shin-service-frontend.onrender.com/admin

> Render на бесплатном тарифе «усыпляет» сервис после периода неактивности.
> Первый запрос после простоя может занять 30–60 секунд — это нормально,
> просто дождитесь загрузки.

## Технологии

- Frontend: React, TypeScript, Tailwind CSS, Axios, Vite
- Backend: Python, FastAPI, Pydantic
- База данных: SQLite
- Развёртывание: Docker Compose (локально), Render (демо)

## Требования

- Docker Desktop 20+ (для запуска через Docker)
- Node.js 18+ и npm (для локального запуска фронтенда)
- Python 3.10+ (для локального запуска бэкенда)

## Запуск через Docker (локально)

В корне проекта выполните:

```bash
docker compose up --build
```

После запуска:

- Сайт: http://localhost:3000
- API (Swagger UI): http://localhost:8000/docs
- Админ-панель: http://localhost:3000/admin

## Запуск без Docker (локально)

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend будет доступен на http://localhost:8000, Swagger — http://localhost:8000/docs.

### Frontend

В новом терминале из корня проекта:

```bash
npm install
npm run dev
```

Frontend будет доступен на http://localhost:5173 (порт по умолчанию у Vite).

> Адрес фронтенда зависит от способа запуска:
> - Docker: http://localhost:3000
> - `npm run dev`: http://localhost:5173
> - Render: https://shin-service-frontend.onrender.com

## Переменные окружения

Для локального запуска создайте файл `.env` в корне проекта на основе `.env.example`:

```
VITE_API_URL=http://localhost:8000
```

Для сборки, которая смотрит на Render, адрес API:

```
VITE_API_URL=https://shin-service-backend.onrender.com
```

Файл `.env` в репозиторий не коммитится (он в `.gitignore`).

## Учебные учётные записи

| Роль | Email | Пароль | Доступ |
|------|-------|--------|--------|
| Менеджер (администратор) | manager@example.com | manager123 | Просмотр и обработка заявок в `/admin` |
| Клиент | client@example.com | client123 | Просмотр каталога, отправка заявок, отзывы |

> Замените email и пароли на реальные из вашего проекта (сиды в backend).

## Структура проекта

```
praktika-shine-sevice/
├── backend/                # FastAPI-приложение
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── requirements.txt
├── frontend/               # React + TypeScript (Vite)
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── App.tsx
│   └── package.json
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Что не попадает в репозиторий и архив

В `.gitignore` исключены:

- `node_modules/`, `dist/` — зависимости и сборка фронтенда;
- `venv/`, `.venv/`, `__pycache__/` — окружение и кэш Python;
- `.env` — локальные переменные окружения;
- `.idea/`, `.vscode/` — настройки IDE.

## Примечания

- При первом запуске backend автоматически создаёт таблицы SQLite
  и заполняет их тестовыми данными.
- Если меняете порт фронтенда в `docker-compose.yml`, обновите адреса
  в этом README и в разделе «Инструкция запуска» отчёта.
- Демо на Render разворачивается из ветки `main` репозитория:
  frontend — как Static Site, backend — как Web Service.