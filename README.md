# URL Shortener

A small, full-stack URL shortener that takes a long link and returns a short one you can share. The frontend is a lightweight Vite + React UI, and the backend is a Node/Express API backed by MongoDB.

---

## What it does

- Accepts a long URL from the UI
- Validates and normalizes it on the server
- Generates a short code
- Redirects visitors when the short link is used
- Tracks click counts

---

## Project layout

```
UrlShortner/
  backend/   # Express + MongoDB API
  frontend/  # React UI (Vite)
```

---

## Flow diagram

![URL Shortener Flow](UrlShortner_Flow_Diagram.png)

---

## How it works (high level)

1. You enter a long URL in the UI and hit **Shorten**.
2. The frontend posts the URL to the backend API.
3. The server validates the URL, generates a short code, and stores it.
4. The UI shows the new short URL.
5. When someone visits the short URL, the server redirects them to the original link and increments the click count.

---

## Running locally

### Backend

```
cd backend
npm install
npm run dev
```

### Frontend

```
cd frontend
npm install
npm run dev
```

---

## Notes

- The backend expects `BASE_URL` in your environment (e.g. `http://localhost:5000`).
- MongoDB connection settings live in `backend/src/config/db.js`.
