from pydantic import BaseModel
from typing import Optional

# --- USER SCHEMAS ---
class UserBase(BaseModel):
    email: str

class UserCreate(UserBase):
    name: str
    password: str

class UserLogin(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    name: str
    class Config:
        from_attributes = True

# --- TOKEN SCHEMAS ---
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# --- TASK SCHEMAS ---
class TaskBase(BaseModel):
    title: str
    # REMOVED 'description' HERE TO FIX THE CRASH

class TaskCreate(TaskBase):
    is_completed: bool = False 

class TaskResponse(TaskBase):
    id: int
    owner_id: int
    is_completed: bool
    class Config:
        from_attributes = True