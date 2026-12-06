from pydantic import BaseModel, Field

class ReviewCreate(BaseModel):
    author: str = Field(min_length=2, max_length=60)
    text: str = Field(min_length=5, max_length=500)
    rating: int = Field(ge=1, le=5)

class InquiryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=60)
    phone: str = Field(min_length=5, max_length=30)
    message: str = Field(min_length=5, max_length=500)

class InquiryStatus(BaseModel):
    status: str