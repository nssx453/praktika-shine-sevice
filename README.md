# Веб-приложение «Шиномонтаж» (Вариант 102)
Студент: Шевченко Анастасия Михайловна
Группа: ИСП9-Kh34

## Технологии
* Frontend: React, TypeScript, Tailwind CSS, Axios, Vite
* Backend: Python, FastAPI, SQLite, Pydantic
* Запуск: Docker Compose

## Запуск проекта одной командой
Убедитесь, что у вас установлен Docker Desktop.
В корне проекта выполните:
```bash
docker compose up --build
Сайт: http://localhost:3000
API (Swagger): http://localhost:8000/docs

Запуск без Docker (локально)
Бэкенд: зайдите в папку fastapi, активируйте venv, установите pip install -r requirements.txt, запустите uvicorn main:app --reload.

Фронтенд: в корне проекта выполните npm install, затем npm run dev.

Учебные роли
Клиент: доступен весь сайт (просмотр, заявки, отзывы).

Администратор (Менеджер): доступен по адресу http://localhost:5173/admin (просмотр и обработка заявок).