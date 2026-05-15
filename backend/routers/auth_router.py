from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from database import users_collection
from auth import get_password_hash, verify_password, create_access_token
import uuid

router = APIRouter(prefix="/auth", tags=["Auth"])

class UserSignup(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

@router.post("/signup")
async def signup(user: UserSignup):
    if users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_id = f"USR_{uuid.uuid4().hex[:8]}"
    hashed_password = get_password_hash(user.password)
    
    user_dict = {
        "id": user_id,
        "name": user.name,
        "email": user.email,
        "hashed_password": hashed_password
    }
    
    users_collection.insert_one(user_dict)
    return {"message": "User created successfully", "id": user_id}

@router.post("/login")
async def login(user: UserLogin):
    db_user = users_collection.find_one({"email": user.email})
    if not db_user or not verify_password(user.password, db_user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    access_token = create_access_token(data={"sub": db_user["id"]})
    return {"access_token": access_token, "token_type": "bearer", "user": {"name": db_user["name"], "email": db_user["email"]}}