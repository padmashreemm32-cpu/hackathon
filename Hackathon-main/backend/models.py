from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    name: str
    email: EmailStr
    created_at: datetime

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None


class JobPosting(BaseModel):
    title: str
    department: str
    location: str
    type: str  # Full-time, Part-time, Contract, Internship
    description: str
    requirements: List[str]
    responsibilities: List[str]
    skills: List[str]
    salary_range: Optional[str] = None
    experience_level: str  # Entry, Mid, Senior, Lead
    status: str = "active"  # active, closed, draft

class JobPostingUpdate(BaseModel):
    title: Optional[str] = None
    department: Optional[str] = None
    location: Optional[str] = None
    type: Optional[str] = None
    description: Optional[str] = None
    requirements: Optional[List[str]] = None
    responsibilities: Optional[List[str]] = None
    skills: Optional[List[str]] = None
    salary_range: Optional[str] = None
    experience_level: Optional[str] = None
    status: Optional[str] = None

class JobApplication(BaseModel):
    job_id: str
    name: str
    email: EmailStr
    phone: str
    experience: str
    cover_letter: Optional[str] = None
    resume_filename: str
    resume_data: str  # Base64 encoded resume file
    linkedin_url: Optional[str] = None
    portfolio_url: Optional[str] = None

class JobApplicationResponse(BaseModel):
    id: str
    job_id: str
    job_title: str
    name: str
    email: EmailStr
    phone: str
    experience: str
    cover_letter: Optional[str]
    resume_filename: str
    linkedin_url: Optional[str]
    portfolio_url: Optional[str]
    status: str
    applied_at: datetime