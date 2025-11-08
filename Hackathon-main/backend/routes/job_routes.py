from fastapi import APIRouter, HTTPException, Depends, status
from typing import List
from datetime import datetime
from bson import ObjectId
import base64

from database import jobs_collection, job_applications_collection
from models import JobPosting, JobPostingUpdate, JobApplication, JobApplicationResponse
from auth import get_current_user

router = APIRouter()

# Helper function to serialize MongoDB documents
def serialize_job(job):
    if job:
        job["id"] = str(job["_id"])
        del job["_id"]
    return job

def serialize_application(app):
    if app:
        app["id"] = str(app["_id"])
        del app["_id"]
    return app

# ===== ADMIN ROUTES =====

@router.get("/admin/jobs", response_model=List[dict])
async def get_admin_jobs(current_user: str = Depends(get_current_user)):
    """Get all jobs (admin only)"""
    try:
        jobs = []
        async for job in jobs_collection.find():
            # Count applications for this job
            app_count = await job_applications_collection.count_documents({"job_id": str(job["_id"])})
            job_dict = serialize_job(job)
            job_dict["application_count"] = app_count
            jobs.append(job_dict)
        return jobs
    except Exception as e:
        print(f"Error fetching admin jobs: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch jobs")

@router.post("/admin/jobs", status_code=status.HTTP_201_CREATED)
async def create_job(job: JobPosting, current_user: str = Depends(get_current_user)):
    """Create a new job posting (admin only)"""
    try:
        job_dict = job.dict()
        job_dict["created_at"] = datetime.utcnow()
        job_dict["updated_at"] = datetime.utcnow()
        
        result = await jobs_collection.insert_one(job_dict)
        created_job = await jobs_collection.find_one({"_id": result.inserted_id})
        
        return serialize_job(created_job)
    except Exception as e:
        print(f"Error creating job: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to create job")

@router.put("/admin/jobs/{job_id}")
async def update_job(job_id: str, job: JobPostingUpdate, current_user: str = Depends(get_current_user)):
    """Update a job posting (admin only)"""
    try:
        update_data = {k: v for k, v in job.dict(exclude_unset=True).items() if v is not None}
        update_data["updated_at"] = datetime.utcnow()
        
        result = await jobs_collection.update_one(
            {"_id": ObjectId(job_id)},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Job not found")
        
        updated_job = await jobs_collection.find_one({"_id": ObjectId(job_id)})
        return serialize_job(updated_job)
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error updating job: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to update job")

@router.delete("/admin/jobs/{job_id}")
async def delete_job(job_id: str, current_user: str = Depends(get_current_user)):
    """Delete a job posting (admin only)"""
    try:
        result = await jobs_collection.delete_one({"_id": ObjectId(job_id)})
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Job not found")
        
        # Also delete all applications for this job
        await job_applications_collection.delete_many({"job_id": job_id})
        
        return {"message": "Job deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error deleting job: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to delete job")

@router.get("/admin/applications", response_model=List[dict])
async def get_all_applications(current_user: str = Depends(get_current_user)):
    """Get all job applications (admin only)"""
    try:
        applications = []
        async for app in job_applications_collection.find():
            app_dict = serialize_application(app)
            
            # Get job title
            job = await jobs_collection.find_one({"_id": ObjectId(app["job_id"])})
            app_dict["job_title"] = job["title"] if job else "Unknown"
            
            applications.append(app_dict)
        
        return applications
    except Exception as e:
        print(f"Error fetching applications: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch applications")

@router.get("/admin/applications/{application_id}/resume")
async def download_resume(application_id: str, current_user: str = Depends(get_current_user)):
    """Download resume for an application (admin only)"""
    try:
        application = await job_applications_collection.find_one({"_id": ObjectId(application_id)})
        
        if not application:
            raise HTTPException(status_code=404, detail="Application not found")
        
        return {
            "filename": application["resume_filename"],
            "data": application["resume_data"]
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error downloading resume: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to download resume")

@router.patch("/admin/applications/{application_id}/status")
async def update_application_status(
    application_id: str,
    status: str,
    current_user: str = Depends(get_current_user)
):
    """Update application status (admin only)"""
    try:
        valid_statuses = ["pending", "reviewed", "shortlisted", "rejected"]
        if status not in valid_statuses:
            raise HTTPException(status_code=400, detail="Invalid status")
        
        result = await job_applications_collection.update_one(
            {"_id": ObjectId(application_id)},
            {"$set": {"status": status, "updated_at": datetime.utcnow()}}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Application not found")
        
        return {"message": "Status updated successfully", "status": status}
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error updating status: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to update status")

# ===== PUBLIC/USER ROUTES =====

@router.get("/jobs", response_model=List[dict])
async def get_jobs():
    """Get all active job postings (public)"""
    try:
        jobs = []
        async for job in jobs_collection.find({"status": "active"}):
            jobs.append(serialize_job(job))
        return jobs
    except Exception as e:
        print(f"Error fetching jobs: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch jobs")

@router.get("/jobs/{job_id}")
async def get_job_details(job_id: str):
    """Get details of a specific job (public)"""
    try:
        job = await jobs_collection.find_one({"_id": ObjectId(job_id)})
        
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        
        return serialize_job(job)
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error fetching job details: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch job details")

@router.post("/jobs/{job_id}/apply", status_code=status.HTTP_201_CREATED)
async def apply_for_job(
    job_id: str,
    application: JobApplication,
    current_user: str = Depends(get_current_user)
):
    """Apply for a job (authenticated users)"""
    try:
        # Verify job exists
        job = await jobs_collection.find_one({"_id": ObjectId(job_id)})
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        
        # Check if user already applied
        existing_app = await job_applications_collection.find_one({
            "job_id": job_id,
            "email": application.email
        })
        if existing_app:
            raise HTTPException(status_code=400, detail="You have already applied for this job")
        
        # Create application
        app_dict = application.dict()
        app_dict["user_email"] = current_user
        app_dict["status"] = "pending"
        app_dict["applied_at"] = datetime.utcnow()
        
        result = await job_applications_collection.insert_one(app_dict)
        
        return {
            "message": "Application submitted successfully",
            "application_id": str(result.inserted_id)
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error submitting application: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to submit application")

@router.get("/my-applications", response_model=List[dict])
async def get_my_applications(current_user: str = Depends(get_current_user)):
    """Get current user's applications"""
    try:
        applications = []
        async for app in job_applications_collection.find({"user_email": current_user}):
            app_dict = serialize_application(app)
            
            # Get job title
            job = await jobs_collection.find_one({"_id": ObjectId(app["job_id"])})
            app_dict["job_title"] = job["title"] if job else "Unknown"
            
            applications.append(app_dict)
        
        return applications
    except Exception as e:
        print(f"Error fetching my applications: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch applications")