# Lunar Shades × Shantushti Eye Centre

Integrated Eye-Care & Optical Website built with **React + Vite + Tailwind CSS + Framer Motion** on the frontend and **Node.js + Express + MongoDB (Mongoose)** on the backend.

## Project Structure

- `frontend/` — React SPA with dedicated pages (`/`, `/eye-care`, `/optical-store`, `/eye-camps`, `/about-us`, `/contact`, `/admin`, `/privacy-policy`, `/terms`).
- `backend/` — Express REST API with Mongoose models (`Appointment`, `ContactEnquiry`, `CampEnquiry`, `Product`, `AdminUser`), JWT admin authentication, and rate-limited endpoints.

## Running Locally

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

- Set `MONGODB_URI` in `backend/.env` for MongoDB persistence (for quick local testing without a local MongoDB daemon, `ALLOW_MEMORY_FALLBACK=true` is enabled in `.env.example`).
- To seed sample optical products and an optional administrator user into MongoDB:
  1. Set `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`, and `JWT_SECRET` in `backend/.env`.
  2. Run `npm run seed`.

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

- Open `http://localhost:5173`.

## Content Verification & Placeholders

- **Verified details sourced from the provided branding PDF:**
  - Brand names & taglines: `Lunar Shades` ("See Better. Live Brighter.") and `Shantushti Eye Centre` (`Dr. Abhishek Dagar`).
  - Phone numbers visible on clinic signage (Page 8): `+91 97172 93827` (Dr. Abhishek Dagar), `+91 93555 41103` (Admin — Irfan), `+91 93194 49316` (Admin — Nadeem).
  - Mobile Eye Clinic marked **Coming Soon**.
- **Placeholders to replace prior to launch:**
  - Clinic street address, email address, clinic hours, and social media URLs (`frontend/src/data/siteConfig.js`).
  - `VITE_CLINIC_MAP_QUERY` in `frontend/.env` to render the Google Map embed.
  - Sample optical catalogue items (`backend/src/data/memoryStore.js` and `frontend/src/data/siteConfig.js`) once live inventory and photography are supplied.
