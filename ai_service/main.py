from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from recommendation import calculate_ai_score

app = FastAPI(
    title="Jan Sahayak AI Microservice",
    description="Python FastAPI service for scheme recommendation and NLP query analysis",
    version="1.0.0"
)

class CitizenProfile(BaseModel):
    age: int
    gender: Optional[str] = "All"
    occupation: Optional[str] = "Other"
    incomeCategory: Optional[str] = "Low"
    socialCategory: Optional[str] = "General"
    state: Optional[str] = "Uttar Pradesh"
    familyMembers: Optional[int] = 3

class ChatRequest(BaseModel):
    message: str
    language: Optional[str] = "en"

@app.get("/")
def health_check():
    return {
        "status": "active",
        "service": "Jan Sahayak AI FastAPI Engine",
        "version": "1.0.0"
    }

@app.post("/recommend")
def recommend_schemes(profile: CitizenProfile):
    # Mock scheme array for scoring endpoint
    sample_schemes = [
        {"id": "sch_1", "title": "PM-KISAN", "minAge": 18, "maxAge": 100, "gender": "All", "maxIncomeCategory": "Low"},
        {"id": "sch_2", "title": "Post-Matric Scholarship", "minAge": 14, "maxAge": 30, "gender": "All", "maxIncomeCategory": "Low"},
        {"id": "sch_3", "title": "Ayushman Bharat", "minAge": 0, "maxAge": 120, "gender": "All", "maxIncomeCategory": "Low"},
        {"id": "sch_4", "title": "Sukanya Samriddhi Yojana", "minAge": 0, "maxAge": 10, "gender": "Female", "maxIncomeCategory": "All"}
    ]
    
    results = []
    user_dict = profile.dict()
    for s in sample_schemes:
        res = calculate_ai_score(user_dict, s)
        results.append({
            "scheme_id": s["id"],
            "scheme_title": s["title"],
            "recommendation_score": res["score"],
            "is_eligible": res["is_eligible"],
            "reasons": res["explanation"]
        })
        
    results.sort(key=lambda x: x["recommendation_score"], reverse=True)
    return {"status": "success", "profile": user_dict, "recommendations": results}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
