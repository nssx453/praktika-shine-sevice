import sqlite3
import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

DB_NAME = os.getenv("DATABASE_NAME", "shin_service.db")
DB_PATH = Path(__file__).with_name(DB_NAME)

def get_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection

def init_db():
    with get_connection() as db:
        db.executescript("""
        CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT);
        CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL);
        CREATE TABLE IF NOT EXISTS services (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, description TEXT, price INTEGER, category_id INTEGER);
        CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY AUTOINCREMENT, author TEXT, text TEXT, rating INTEGER);
        CREATE TABLE IF NOT EXISTS inquiries (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, phone TEXT, message TEXT, status TEXT DEFAULT 'Новое');
        """)
        if db.execute("SELECT COUNT(*) FROM categories").fetchone()[0] == 0:
            db.executemany("INSERT INTO categories(name) VALUES (?)", [("Колёса",), ("Шины",), ("Доп. услуги",)])
            db.executemany("INSERT INTO services(title, description, price, category_id) VALUES (?, ?, ?, ?)", [
                ("Сезонная замена", "Снимем старые и установим сезонный комплект.", 1800, 1),
                ("Балансировка", "Проверим баланс колёс.", 1200, 1),
                ("Ремонт прокола", "Проверим повреждение и выполним ремонт.", 900, 2),
            ])