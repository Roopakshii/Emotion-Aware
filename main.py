from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import datetime
import re

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalysisRequest(BaseModel):
    text: str

class AnalysisResponse(BaseModel):
    emotion: str
    confidence: float
    short_summary: str
    suggestions: list
    breathing_exercise: dict
    timestamp: str

EMOTION_KEYWORDS = {
    "sadness": ["sad", "down", "depressed", "cry", "lonely"],
    "anxiety": ["anxious", "anxiety", "panic", "worried", "overwhelmed"],
    "stress": ["stressed", "burnout", "tired", "exhausted"],
    "anger": ["angry", "mad", "furious", "irritated", "annoyed"],
    "joy": ["happy", "joy", "excited", "great", "cheerful"],
    "neutral": []
}

SUGGESTIONS = {
    "sadness": [
        "Write one comforting sentence to yourself.",
        "Listen to one relaxing song.",
        "Do one round of slow breathing."
    ],
    "anxiety": [
        "Try 4-4-6 breathing for one round.",
        "Write down one small task.",
        "Take a 60-second pause."
    ],
    "stress": [
        "Do a shoulder stretch for 20 seconds.",
        "Drink a glass of water.",
        "Set a quick 5-minute break."
    ],
    "anger": [
        "Step away for 60 seconds.",
        "Do one slow breath-in breath-out.",
        "Write the emotion name silently."
    ],
    "joy": [
        "Share this moment with someone.",
        "Take a photo or journal it.",
        "Celebrate with a smile!"
    ],
    "neutral": [
        "Notice one good thing around you.",
        "Do one mindful breath.",
        "Write one gratitude sentence."
    ]
}

BREATHING = {
    "name": "4-4-6 Breathing",
    "inhale": 4,
    "hold": 4,
    "exhale": 6,
    "rounds": 3
}

def detect_emotion(text):
    t = text.lower()
    scores = {k: 0 for k in EMOTION_KEYWORDS}

    words = re.findall(r"\w+", t)

    for mood, kwlist in EMOTION_KEYWORDS.items():
        for kw in kwlist:
            for w in words:
                if kw in w:
                    scores[mood] += 1

    emotion = max(scores, key=scores.get)
    total = sum(scores.values())
    confidence = 0.5 if total == 0 else min(0.95, 0.4 + (scores[emotion] / total))

    summary = text.strip()[:140] + ("..." if len(text) > 140 else "")

    return emotion, round(confidence, 2), summary


@app.post("/analyze", response_model=AnalysisResponse)
async def analyze(payload: AnalysisRequest):
    emotion, conf, summary = detect_emotion(payload.text)

    return {
        "emotion": emotion,
        "confidence": conf,
        "short_summary": summary,
        "suggestions": SUGGESTIONS[emotion],
        "breathing_exercise": BREATHING,
        "timestamp": datetime.datetime.utcnow().isoformat()
    }


@app.get("/")
def home():
    return {"status": "Backend running"}
