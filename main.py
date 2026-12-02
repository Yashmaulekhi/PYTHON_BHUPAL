"""
🏏 Cricket World - FastAPI Backend
Cricket Practice, Bats, Balls & Famous Quotes Website
"""

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel
from typing import List
import uvicorn

# FastAPI App Initialize
app = FastAPI(
    title="🏏 Cricket World API",
    description="Cricket Practice Tips, Bats, Balls & Famous Quotes",
    version="1.0.0"
)

# Templates & Static Files
templates = Jinja2Templates(directory="templates")

# ==================== DATA MODELS ====================

class PracticeTip(BaseModel):
    id: int
    title: str
    icon: str
    description: str
    tips: List[str]

class Bat(BaseModel):
    id: int
    name: str
    description: str
    features: List[str]
    price_range: str

class Ball(BaseModel):
    id: int
    name: str
    description: str
    features: List[str]
    used_in: str

class Quote(BaseModel):
    id: int
    text: str
    author: str
    role: str

# ==================== DATA STORE ====================

practice_tips_data = [
    {
        "id": 1,
        "title": "Batting Practice",
        "icon": "🏏",
        "description": "Practice your stance, grip, and footwork daily. Focus on playing straight and watching the ball closely.",
        "tips": [
            "Keep your head still while playing shots",
            "Practice against different types of bowling",
            "Work on your timing at the nets",
            "Use a bowling machine for consistent practice"
        ]
    },
    {
        "id": 2,
        "title": "Bowling Practice",
        "icon": "⚾",
        "description": "Develop your action, focus on line and length consistency. Build stamina and strength.",
        "tips": [
            "Maintain a consistent run-up",
            "Practice your follow-through",
            "Work on variations (swing, spin, pace)",
            "Build shoulder and core strength"
        ]
    },
    {
        "id": 3,
        "title": "Fielding Practice",
        "icon": "🧤",
        "description": "Agility, reflexes, and throwing accuracy are key. Practice catching and ground fielding.",
        "tips": [
            "Practice slip catching daily",
            "Work on your throwing arm strength",
            "Improve your agility with ladder drills",
            "Practice diving catches on soft ground"
        ]
    },
    {
        "id": 4,
        "title": "Fitness & Stamina",
        "icon": "💪",
        "description": "Cricket requires endurance. Build your fitness with running, strength training, and flexibility exercises.",
        "tips": [
            "Run 3-5 km daily for stamina",
            "Do strength training 3 times a week",
            "Practice yoga for flexibility",
            "Stay hydrated during practice"
        ]
    },
    {
        "id": 5,
        "title": "Mental Preparation",
        "icon": "🧠",
        "description": "Cricket is 70% mental. Develop concentration, patience, and match awareness.",
        "tips": [
            "Visualize your shots before playing",
            "Practice meditation for focus",
            "Watch match recordings to learn",
            "Stay calm under pressure"
        ]
    },
    {
        "id": 6,
        "title": "Team Practice",
        "icon": "👥",
        "description": "Play practice matches, work on communication, and develop team strategies.",
        "tips": [
            "Play net sessions with team members",
            "Communicate during fielding",
            "Discuss strategies before matches",
            "Support and encourage teammates"
        ]
    }
]

bats_data = [
    {
        "id": 1,
        "name": "English Willow Bat",
        "description": "Premium quality bat made from English willow tree. Used by professional players worldwide. Best for leather ball cricket.",
        "features": ["Lightweight & powerful", "Excellent ping and response", "Used in international cricket", "Grades: Grade 1 to Grade 4"],
        "price_range": "₹5,000 - ₹30,000+"
    },
    {
        "id": 2,
        "name": "Kashmir Willow Bat",
        "description": "Made from Kashmir willow, these bats are heavier but more affordable. Great for beginners and intermediate players.",
        "features": ["Durable & long-lasting", "Heavier than English willow", "Budget-friendly option", "Good for practice sessions"],
        "price_range": "₹1,500 - ₹8,000"
    },
    {
        "id": 3,
        "name": "Tennis Ball Bat",
        "description": "Specially designed for tennis ball cricket. Lighter and smaller than professional bats. Perfect for gully cricket.",
        "features": ["Lightweight design", "Perfect for gully cricket", "Affordable for everyone", "Flat face for powerful shots"],
        "price_range": "₹500 - ₹2,000"
    },
    {
        "id": 4,
        "name": "Training/Practice Bat",
        "description": "Heavy practice bats used to build strength and improve technique during training sessions.",
        "features": ["Extra heavy for training", "Builds wrist strength", "Improves bat speed", "Used by coaches for drills"],
        "price_range": "₹2,000 - ₹5,000"
    },
    {
        "id": 5,
        "name": "Short Handle (SH) Bat",
        "description": "Standard size bat for adults. Most commonly used size in professional and amateur cricket worldwide.",
        "features": ["Standard adult size", "54 inches length", "Most popular size", "Used in all formats of cricket"],
        "price_range": "₹3,000 - ₹25,000"
    },
    {
        "id": 6,
        "name": "Junior/Youth Bat",
        "description": "Smaller bats designed for young players. Available in various sizes for different age groups from 5 to 15 years.",
        "features": ["Size 0 to Size 6 available", "Lightweight for kids", "Age 5-15 years", "Helps develop proper technique"],
        "price_range": "₹800 - ₹3,000"
    }
]

balls_data = [
    {
        "id": 1,
        "name": "Red Leather Ball",
        "description": "Traditional red ball used in Test cricket and first-class matches. Made with cork core and leather cover with prominent seam.",
        "features": ["Used in Test cricket", "Hard cork core", "Leather cover with seam", "Swings more in overcast conditions"],
        "used_in": "Test Cricket & First-Class"
    },
    {
        "id": 2,
        "name": "White Leather Ball",
        "description": "White ball used in limited-overs cricket (ODI & T20) for better visibility under floodlights during day-night matches.",
        "features": ["Used in ODI & T20", "Better visibility at night", "Same weight as red ball", "Dew resistant coating applied"],
        "used_in": "ODI & T20 Cricket"
    },
    {
        "id": 3,
        "name": "Pink Ball",
        "description": "Pink ball used in Day-Night Test matches. Offers better visibility in both day and night conditions with extra lacquer.",
        "features": ["Day-Night Test matches", "Visible in all conditions", "Extra lacquer coating", "First used in 2015 (Aus vs NZ)"],
        "used_in": "Day-Night Test Matches"
    },
    {
        "id": 4,
        "name": "Tennis Ball",
        "description": "Rubber ball covered with felt. Most popular ball for gully cricket, casual matches, and beginner practice sessions.",
        "features": ["Gully cricket favorite", "Soft rubber core", "Felt covering", "Safe for beginners & kids"],
        "used_in": "Gully Cricket & Practice"
    },
    {
        "id": 5,
        "name": "Training/Heavy Ball",
        "description": "Heavier balls used for practice to build bowling strength and improve accuracy during training sessions.",
        "features": ["Extra weight for training", "Builds bowling strength", "Improves accuracy", "Used in nets practice"],
        "used_in": "Training & Nets Practice"
    },
    {
        "id": 6,
        "name": "Soft Ball (Incrediball)",
        "description": "Very soft ball designed for young children and absolute beginners. Reduces injury risk while learning basics.",
        "features": ["Ultra soft & safe", "For kids & beginners", "Reduces injury risk", "Perfect for coaching academies"],
        "used_in": "Kids Cricket & Coaching"
    }
]

quotes_data = [
    {
        "id": 1,
        "text": "Cricket is a game of glorious uncertainties.",
        "author": "Sir Donald Bradman",
        "role": "Greatest Batsman Ever"
    },
    {
        "id": 2,
        "text": "I have failed at times, but I never stopped trying.",
        "author": "Sachin Tendulkar",
        "role": "Master Blaster - India"
    },
    {
        "id": 3,
        "text": "The game is not about how you start, it's about how you finish.",
        "author": "Virat Kohli",
        "role": "Run Machine - India"
    },
    {
        "id": 4,
        "text": "Cricket is not just a sport, it's a religion in India.",
        "author": "Sunil Gavaskar",
        "role": "Little Master - India"
    },
    {
        "id": 5,
        "text": "I am not a crook, I am a cricketer.",
        "author": "Shane Warne",
        "role": "King of Spin - Australia"
    },
    {
        "id": 6,
        "text": "You only lose when you stop trying.",
        "author": "MS Dhoni",
        "role": "Captain Cool - India"
    },
    {
        "id": 7,
        "text": "Hard work beats talent when talent doesn't work hard.",
        "author": "Wasim Akram",
        "role": "King of Swing - Pakistan"
    },
    {
        "id": 8,
        "text": "The art of cricket is to play straight and keep it simple.",
        "author": "Ricky Ponting",
        "role": "Australian Legend"
    },
    {
        "id": 9,
        "text": "Pressure is a privilege. Embrace it and perform.",
        "author": "Brian Lara",
        "role": "Prince of Trinidad"
    },
    {
        "id": 10,
        "text": "Cricket is the only game where a gentleman can be both a warrior and a scholar.",
        "author": "Rahul Dravid",
        "role": "The Wall - India"
    },
    {
        "id": 11,
        "text": "It's not whether you get knocked down, it's whether you get up again.",
        "author": "Viv Richards",
        "role": "Master of West Indies"
    },
    {
        "id": 12,
        "text": "The beauty of cricket is that anyone can play it, anywhere, anytime.",
        "author": "Anil Kumble",
        "role": "Spin Legend - India"
    }
]

# ==================== API ENDPOINTS ====================

@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    """Home page - renders the main website"""
    return templates.TemplateResponse("index.html", {
        "request": request,
        "practice_tips": practice_tips_data,
        "bats": bats_data,
        "balls": balls_data,
        "quotes": quotes_data
    })

# --- Practice Tips API ---
@app.get("/api/practice-tips", response_model=List[PracticeTip])
async def get_practice_tips():
    """Get all cricket practice tips"""
    return practice_tips_data

@app.get("/api/practice-tips/{tip_id}", response_model=PracticeTip)
async def get_practice_tip(tip_id: int):
    """Get a specific practice tip by ID"""
    for tip in practice_tips_data:
        if tip["id"] == tip_id:
            return tip
    return {"error": "Tip not found"}

# --- Bats API ---
@app.get("/api/bats", response_model=List[Bat])
async def get_bats():
    """Get all types of cricket bats"""
    return bats_data

@app.get("/api/bats/{bat_id}", response_model=Bat)
async def get_bat(bat_id: int):
    """Get a specific bat by ID"""
    for bat in bats_data:
        if bat["id"] == bat_id:
            return bat
    return {"error": "Bat not found"}

# --- Balls API ---
@app.get("/api/balls", response_model=List[Ball])
async def get_balls():
    """Get all types of cricket balls"""
    return balls_data

@app.get("/api/balls/{ball_id}", response_model=Ball)
async def get_ball(ball_id: int):
    """Get a specific ball by ID"""
    for ball in balls_data:
        if ball["id"] == ball_id:
            return ball
    return {"error": "Ball not found"}

# --- Quotes API ---
@app.get("/api/quotes", response_model=List[Quote])
async def get_quotes():
    """Get all famous cricket quotes"""
    return quotes_data

@app.get("/api/quotes/random")
async def get_random_quote():
    """Get a random cricket quote"""
    import random
    return random.choice(quotes_data)

@app.get("/api/quotes/{quote_id}", response_model=Quote)
async def get_quote(quote_id: int):
    """Get a specific quote by ID"""
    for quote in quotes_data:
        if quote["id"] == quote_id:
            return quote
    return {"error": "Quote not found"}

# --- Search API ---
@app.get("/api/search")
async def search_cricket(query: str):
    """Search across all cricket data"""
    results = {
        "practice_tips": [],
        "bats": [],
        "balls": [],
        "quotes": []
    }
    
    query_lower = query.lower()
    
    for tip in practice_tips_data:
        if query_lower in tip["title"].lower() or query_lower in tip["description"].lower():
            results["practice_tips"].append(tip)
    
    for bat in bats_data:
        if query_lower in bat["name"].lower() or query_lower in bat["description"].lower():
            results["bats"].append(bat)
    
    for ball in balls_data:
        if query_lower in ball["name"].lower() or query_lower in ball["description"].lower():
            results["balls"].append(ball)
    
    for quote in quotes_data:
        if query_lower in quote["text"].lower() or query_lower in quote["author"].lower():
            results["quotes"].append(quote)
    
    return results

# ==================== RUN SERVER ====================

if __name__ == "__main__":
    print("""
    ╔══════════════════════════════════════════╗
    ║   🏏 Cricket World - FastAPI Server     ║
    ║   ──────────────────────────────────    ║
    ║   Server running at:                    ║
    ║   http://localhost:8000                 ║
    ║                                         ║
    ║   API Docs:                             ║
    ║   http://localhost:8000/docs            ║
    ║                                         ║
    ║   Endpoints:                            ║
    ║   GET /              - Home Page        ║
    ║   GET /api/practice-tips               ║
    ║   GET /api/bats                        ║
    ║   GET /api/balls                       ║
    ║   GET /api/quotes                      ║
    ║   GET /api/quotes/random               ║
    ║   GET /api/search?query=...            ║
    ╚══════════════════════════════════════════╝
    """)
    uvicorn.run(app, host="0.0.0.0", port=8000)
