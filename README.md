# D&L Travel Adventures Website

Modern React + Vite website for D&L Travel Adventures.

---

## 📦 Project Overview

This is a fully standalone frontend application built with:

- React 18
- Vite
- Tailwind CSS
- React Router
- Local lead capture (no external dependency)

---

## 🚀 Getting Started

### 1. Clone the repository

git clone <your-repo-url>
cd <project-folder>

---

### 2. Install dependencies

npm install

---

### 3. Run development server

npm run dev

App will run at:
http://localhost:5173

---

### 4. Build for production

npm run build

Preview production build:
npm run preview

---

## 🗂️ Project Structure

src/
  components/        # UI + feature components
  pages/             # Route pages
  lib/               # Utilities (auth, storage, helpers)
  assets/            # Static assets (if used)

public/
  images/            # Public images (logos, icons, etc.)
  manifest.json

---

## 🧠 Lead Capture System (Important)

This project currently uses localStorage-based lead capture:

- File: src/lib/leadStorage.js
- Stores submissions in browser only
- Used by:
  - Contact page
  - Plan My Trip form

⚠️ Production Note:
This is a temporary solution.

Next step should be connecting to:
- Firebase
- Supabase
- Custom API
- CRM (HubSpot, etc.)

---

## ⚙️ Configuration

### Path Aliases

Configured via jsconfig.json:

"@/*": ["./src/*"]

Example usage:

import Component from '@/components/Component';

---

## 🎨 Styling

- Tailwind CSS
- Utility-first styling
- No external design system dependency required

---

## 📱 Assets

Public assets should live in:
/public/images/

Example usage:
<link rel="apple-touch-icon" href="/images/apple-touch-icon.png" />

---

## 🧪 Known Warnings (Safe)

You may see:
"implicitly has an 'any' type"

These are handled via JSDoc typing and are safe for now.

---

## 🔐 Authentication

AuthContext is currently stubbed:
src/lib/AuthContext.jsx

No active authentication system is in use.

---

## 🚧 Recommended Next Steps

1. Replace localStorage leads with backend (Firebase/Supabase)
2. Move images off any external hosting (if still present)
3. Add analytics (Google Analytics / PostHog)
4. Add form validation (Zod or React Hook Form)
5. Add SEO enhancements (structured data, sitemap)

---

## 🧱 Deployment

Works with:

- Vercel
- Netlify
- Any static host

---

## 📄 License

Private project — D&L Travel Adventures"# DnL_Travel-1" 
