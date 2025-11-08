from fastapi import APIRouter, HTTPException, Depends
from datetime import timedelta
from models import UserRegister, UserLogin, UserResponse
from database import users_collection
from auth import (
    get_password_hash,
    verify_password,
    create_access_token,
    get_current_user,
    ACCESS_TOKEN_EXPIRE_MINUTES
)
from datetime import datetime

router = APIRouter()

# Admin credentials - keep small note here. In production store in env vars.
ADMIN_EMAIL = "rakesh@gmail.com"
ADMIN_PASSWORD = "Rakesh@1234"

@router.post("/register", response_model=dict)
async def register(user: UserRegister):
    # Check if user already exists
    existing_user = await users_collection.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create new user
    hashed_password = get_password_hash(user.password)
    user_dict = {
        "name": user.name,
        "email": user.email,
        "password": hashed_password,
        "created_at": datetime.utcnow()
    }
    
    result = await users_collection.insert_one(user_dict)
    
    return {
        "message": "User registered successfully",
        "user_id": str(result.inserted_id)
    }

@router.post("/login", response_model=dict)
async def login(user: UserLogin):
    # First check for admin credentials (admin may not exist in DB)
    if user.email == ADMIN_EMAIL and user.password == ADMIN_PASSWORD:
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": user.email}, expires_delta=access_token_expires
        )
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "is_admin": True,
            "redirect_url": "/admin/dashboard",
            "message": "Admin login successful"
        }

    # Regular user flow
    db_user = await users_collection.find_one({"email": user.email})
    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    # Verify password
    if not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    # Create access token for regular user
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "is_admin": False,
        "redirect_url": "/home",
        "message": "Login successful"
    }

@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user_email: str = Depends(get_current_user)):
    user = await users_collection.find_one({"email": current_user_email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return UserResponse(
        id=str(user["_id"]),
        name=user["name"],
        email=user["email"],
        created_at=user["created_at"]
    )