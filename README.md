# CULIVIO 🍽️
### Discover. Cook. Enjoy.

CULIVIO is a modern recipe discovery and cooking platform designed to make everyday cooking easier, more enjoyable, and more inspiring.

Explore recipes, discover different cuisines, view detailed cooking instructions, and find inspiration for your next meal.

**CULIVIO is an English-only platform.**

## ✨ Features

- **Recipe Discovery** – Browse and explore recipes.
- **Recipe Search** – Search for dishes, ingredients, and cuisines.
- **Recipe Categories** – Discover recipes by food category.
- **Recipe Details** – View ingredients, preparation time, cooking time, servings, and instructions.
- **Cooking Assistant** – VELVORIA AI, the planned AI-powered cooking assistant.
- **Responsive Design** – Designed for a smooth browsing experience.

## 🛠️ Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Python
- Django
- Django REST Framework

### Database
- PostgreSQL (Docker configuration)
- SQLite (local development, if configured)

## 📁 Project Structure

```text
CULIVIO/
├── backend/
│   ├── apps/
│   ├── config/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── web/
│   └── android/
│
├── docs/
├── .env.example
├── .gitignore
├── docker-compose.yml
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Rishika0707/culivio.git
cd culivio
```

### 2. Backend setup

```bash
cd backend
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
uv pip install -r requirements.txt
```

Run database migrations:

```bash
python manage.py migrate
```

Start the backend:

```bash
python manage.py runserver
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend/web
npm install
npm run dev
```

Open the website at:

http://localhost:3000

Use the configured backend API URL when connecting the frontend to Django.

## 🧪 Testing

Frontend tests:

```bash
cd frontend/web
npm test
```

Backend tests:

```bash
cd backend
pytest
```

## 🗺️ Future Development

- Enhanced recipe discovery and filtering
- User accounts and personalized favourites
- VELVORIA AI cooking assistant
- Improved nutrition information
- Android application
- Personalized meal planning

## 🔐 Security

- Never upload `.env` files or private API keys.
- Keep database credentials and secret keys private.
- Use `.env.example` to document required environment variables.
- Keep sensitive AI credentials on the backend.

## 👩‍💻 Project

**CULIVIO** – A recipe discovery and cooking platform.

GitHub: https://github.com/Rishika0707/culivio

---

*Cook with joy. Eat with intention.*