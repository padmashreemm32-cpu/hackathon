@echo off
start cmd /k "cd frontend && npm install && npm start"
start cmd /k "cd backend && python -m pip install -r requirements.txt && python -m uvicorn main:app --reload"