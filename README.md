# LinkedIn Clone

A full-stack professional networking application built with Django REST Framework and React. This project includes a Django backend with JWT authentication and a Vite-powered frontend.

## Features

- Custom Django user model
- User registration and authentication
- JWT access and refresh tokens
- REST API backed by Django REST Framework
- React Router-based frontend
- Tailwind CSS and Vite setup
- Accounts, profiles, and posts Django apps
- SQLite database for local development
- CORS support for frontend-to-backend communication

> The project is under active development. Posts and profile functionality are still being completed.

## Tech Stack

### Frontend

- React 19
- React Router DOM
- Vite
- Tailwind CSS 4

### Backend

- Python
- Django 5.2
- Django REST Framework
- Simple JWT
- SQLite
- django-cors-headers

## Project Structure

```text
linkedin_clone/
├── backend/
│   ├── accounts/          # User model, authentication, serializers, and views
│   ├── config/            # Django project settings and URLs
│   ├── posts/             # Posts application
│   ├── profiles/          # User profiles application
│   ├── manage.py
│   ├── requirements.txt
│   └── test_*.py          # Backend integration and connection tests
└── frontend/
    ├── public/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   └── routes/
    ├── package.json
    └── vite.config.js
```

## Prerequisites

- Python 3.12 or newer
- Node.js 20 or newer
- npm

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/johnpaul2015/linkedin_clone.git
cd linkedin_clone
```

### 2. Set up the backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:

```bash
# macOS/Linux
source venv/bin/activate

# Windows
venv\Scripts\activate
```

Install dependencies and prepare the database:

```bash
pip install -r requirements.txt
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

The API will be available at `http://127.0.0.1:8000/`.

### 3. Set up the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173/`.

## API Authentication

The backend uses JSON Web Tokens via `djangorestframework-simplejwt`.

| Endpoint | Method | Description |
| --- | --- | --- |
| `/api/token/` | POST | Obtain an access and refresh token |
| `/api/token/refresh/` | POST | Refresh an access token |
| `/api/accounts/register/` | POST | Register a new account |

Include an access token in authenticated requests:

```http
Authorization: Bearer <access_token>
```

## Running Tests

Run Django tests from the `backend` directory:

```bash
python manage.py test
```

Backend integration and connection scripts can also be executed directly:

```bash
python test_connections.py
python test_integration_workflows.py
```

## Frontend Build

Create a production build:

```bash
cd frontend
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Configuration

The local Django settings currently use:

- SQLite: `backend/db.sqlite3`
- Debug mode enabled
- Development hosts: `127.0.0.1` and `localhost`
- Frontend origins: `localhost:5173` and `127.0.0.1:5173`
- JWT access tokens valid for 60 minutes
- JWT refresh tokens valid for 7 days

Before deploying, replace the development `SECRET_KEY`, disable `DEBUG`, configure `ALLOWED_HOSTS`, and add production database and environment settings.

## Development Status

Planned or ongoing work includes:

- Completing the posts API and associated models
- Completing the profile page
- Expanding user-to-user connection workflows
- Improving frontend styling and layouts
- Adding more automated tests

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Submit a pull request.

## License

No license has been specified for this repository.
