from pydantic import BaseModel
from typing import List, Optional
import datetime

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str
    skills: str = ""

class UserResponse(UserBase):
    id: int
    balance: int
    skills: str
    
    class Config:
        from_attributes = True

class PostBase(BaseModel):
    title: str
    description: str
    type: str # "request" or "offer"
    category: str # "Education", "Tech", "Home", "Pets", "General"
    hours: int

class PostCreate(PostBase):
    pass

class PostResponse(PostBase):
    id: int
    owner_id: int
    created_at: datetime.datetime
    
    class Config:
        from_attributes = True

class TransactionCreate(BaseModel):
    receiver_id: int
    hours: int
    description: str

class TransactionResponse(BaseModel):
    id: int
    sender_id: int
    receiver_id: int
    hours: int
    description: str
    timestamp: datetime.datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None
