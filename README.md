# 🏏 Cricket World - FastAPI Backend

Python aur FastAPI se bana hua Cricket website!

## 🚀 Features

- ✅ Cricket Practice Tips (Batting, Bowling, Fielding, Fitness, Mental, Team)
- ✅ Types of Cricket Bats (English Willow, Kashmir Willow, Tennis Ball, etc.)
- ✅ Types of Cricket Balls (Red, White, Pink, Tennis Ball, etc.)
- ✅ Famous Cricket Quotes (Bradman, Sachin, Kohli, Dhoni, etc.)
- ✅ RESTful API Endpoints
- ✅ Auto-generated API Documentation (Swagger UI)
- ✅ Responsive HTML Templates with Jinja2

## 📦 Installation

```bash
# Install dependencies
pip install -r requirements.txt
```

## 🏃 Run the Server

```bash
# Run the FastAPI server
python main.py
```

Server will start at: **http://localhost:8000**

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Home Page (HTML) |
| GET | `/api/practice-tips` | Get all practice tips |
| GET | `/api/practice-tips/{id}` | Get specific tip |
| GET | `/api/bats` | Get all cricket bats |
| GET | `/api/bats/{id}` | Get specific bat |
| GET | `/api/balls` | Get all cricket balls |
| GET | `/api/balls/{id}` | Get specific ball |
| GET | `/api/quotes` | Get all quotes |
| GET | `/api/quotes/random` | Get random quote |
| GET | `/api/quotes/{id}` | Get specific quote |
| GET | `/api/search?query=bat` | Search all data |

## 📖 API Documentation

After running the server, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🛠️ Tech Stack

- **Python 3.8+**
- **FastAPI** - Modern web framework
- **Uvicorn** - ASGI server
- **Jinja2** - HTML templates
- **Pydantic** - Data validation
- **Tailwind CSS** - Styling

## 📁 Project Structure

```
├── main.py              # FastAPI application
├── requirements.txt     # Python dependencies
├── templates/
│   └── index.html      # Main HTML template
└── README.md           # This file
```

## 🏏 Made with ❤️ for Cricket Lovers
