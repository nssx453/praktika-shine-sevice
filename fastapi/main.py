from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import get_connection, init_db
from schemas import ReviewCreate, InquiryCreate, InquiryStatus

app = FastAPI(title="Шиномонтаж")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup():
    init_db()

@app.get("/")
def home():
    return {"message": "API шиномонтажа работает"}

@app.get("/categories")
def get_categories():
    with get_connection() as db:
        return [dict(row) for row in db.execute("SELECT * FROM categories")]

@app.get("/services")
def get_services(category_id: int | None = None):
    with get_connection() as db:
        sql = """SELECT services.*, categories.name AS category
                 FROM services LEFT JOIN categories
                 ON services.category_id = categories.id"""
        if category_id:
            rows = db.execute(sql + " WHERE category_id = ?", (category_id,)).fetchall()
        else:
            rows = db.execute(sql).fetchall()
        return [dict(row) for row in rows]

@app.get("/services/{service_id}")
def get_service(service_id: int):
    with get_connection() as db:
        row = db.execute(
            """SELECT services.*, categories.name AS category
               FROM services LEFT JOIN categories ON services.category_id = categories.id
               WHERE services.id = ?""", (service_id,)
        ).fetchone()
        if row is None:
            raise HTTPException(status_code=404, detail="Услуга не найдена")
        return dict(row)

@app.get("/reviews")
def get_reviews():
    with get_connection() as db:
        return [dict(row) for row in db.execute("SELECT * FROM reviews ORDER BY id DESC")]

@app.post("/reviews")
def create_review(review: ReviewCreate):
    with get_connection() as db:
        cursor = db.execute(
            "INSERT INTO reviews(author, text, rating) VALUES (?, ?, ?)",
            (review.author, review.text, review.rating)
        )
        db.commit() 
        return {"id": cursor.lastrowid, "message": "Отзыв добавлен"}

@app.post("/inquiries")
def create_inquiry(inquiry: InquiryCreate):
    with get_connection() as db:
        cursor = db.execute(
            "INSERT INTO inquiries(name, phone, message) VALUES (?, ?, ?)",
            (inquiry.name, inquiry.phone, inquiry.message)
        )
        db.commit()  
        return {"id": cursor.lastrowid, "message": "Обращение отправлено"}

@app.get("/inquiries")
def get_inquiries():
    with get_connection() as db:
        return [dict(row) for row in db.execute("SELECT * FROM inquiries ORDER BY id DESC")]

@app.patch("/inquiries/{inquiry_id}")
def update_inquiry(inquiry_id: int, data: InquiryStatus):
    with get_connection() as db:
        cursor = db.execute(
            "UPDATE inquiries SET status = ? WHERE id = ?",
            (data.status, inquiry_id)
        )
        db.commit()  
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Обращение не найдено")
        return {"message": "Статус обновлён"}