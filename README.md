# Weather Travel Assistant ⛅✈

A clean, professional, and high-performance **Weather Travel Assistant** web application built with **Next.js 14**, **React 19**, and **Tailwind CSS**. 

Designed as a modern, high-fidelity meteorological dashboard enabling travelers to search for any city globally, fetch live weather details, and export structured summaries as a JSON payload.

This project is submitted as a **Technical Assessment Submission for the AI/ML Engineering Role** at **PM Accelerator**.

Developed and Designed by **Ayyavari Vamshi Krishna**.

---

## 🌟 Key Features

1. **🔍 Global City Search**: Instant search for any city globally, fetching latitude, longitude, and active weather matrices in real time.
2. **📡 Real-Time API Only**: Powered by verified, live REST endpoint connections to the **OpenWeatherMap API**. No mock data or simulated offline fallbacks.
3. **📊 Professional Meteorological Insights**: Displays temperature, feels-like readings, humidity levels, wind speed, atmospheric pressure, visibility distance, and local sunrise/sunset timings.
4. **📅 5-Day Extended Forecast**: Computes and groups raw hourly forecast metrics into structured horizontal daily outlook cards.
5. **📄 JSON Data Exporter**: Downloads full weather details, coordinates, and 5-day outlook matrices as a structured `.json` file instantly, accompanied by a visual canvas particle confetti celebration.
6. **🌗 Dark / Light Mode Switch**: Translucent glass theme changes colors and glow effects in real time, catering to light and dark reading preferences.
7. **📱 Responsive Layout Design**: Perfectly optimized layout systems that scale smoothly across mobile, tablet, and desktop viewports.

---

## 📂 Project Architecture

```
AI Weather Travel Assistant/
├── .env.example              # Environment variables template
├── next.config.ts            # Next.js export settings (output: 'export')
├── package.json              # Clean, lightweight production dependencies
├── README.md                 # Setup, setup, and deployment guides
└── src/
    ├── app/
    │   ├── globals.css       # Tailwind glassmorphism styles and animations
    │   ├── layout.tsx        # Standard fonts and metadata shell
    │   └── page.tsx          # Main dashboard page and assessment details
    ├── components/
    │   ├── Navbar.tsx         # Brand header, credit tag, search form, and theme toggler
    │   ├── WeatherCard.tsx    # Temperature meters, icons, and dynamic date stamps
    │   ├── WeatherDetails.tsx # Sunrise/sunset clocks, humidity, pressure, and wind tiles
    │   ├── Forecast.tsx       # Horizontal 5-day weather average outlook
    │   ├── JSONExport.tsx     # JSON Exporters with built-in canvas confetti engines
    │   └── Ui/
    │       └── Skeleton.tsx   # Shimmering skeleton loader blocks
    ├── hooks/
    │   └── useWeather.ts     # Main hook querying live weather REST endpoints
    └── types/
        └── weather.ts        # Centralized TypeScript interface schemas
```

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Library**: React 19 (Hooks, Context, Client/Server boundaries)
- **Styling**: Tailwind CSS 4 (Glassmorphic cards, custom gradients, backdrop-filters)
- **Icons**: Lucide React
- **API Fetching**: Axios (clean async-await structures with explicit REST status mapping)
- **Deployment**: Pre-configured for static export compatibility with Vercel and GitHub Pages.

---

## 🚀 Local Installation & Setup

### 1. Clone the Repository
Open your terminal and clone the project directory:
```bash
git clone https://github.com/your-username/ai-weather-travel-assistant.git
cd "AI Weather Travel Assistant"
```

### 2. Install Project Packages
Use `npm` to install all dependencies cleanly:
```bash
npm install
```

### 3. Environment Variable Setup
Create a `.env.local` file in the root directory:
```bash
touch .env.local
```
Add your verified OpenWeatherMap API key:
```env
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
```
*(An `.env.example` file has been provided in the root directory for reference.)*

### 4. Start Local Development Server
Launch the local Hot-Module-Reloading server:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your web browser to interact with the weather app.

### 5. Build and Compile Validation
To ensure that all TypeScript types, ESLint rules, and static build structures pass cleanly:
```bash
npm run build
```
This builds static assets into the `.next` and `out/` folders with absolutely zero errors.

---

## ⚡ Vercel Deployment Guide

Deploying this Next.js project on Vercel is extremely straightforward:

1. Sign in to your [Vercel Account](https://vercel.com).
2. Click **Add New** -> **Project**.
3. Import your GitHub repository.
4. In the **Environment Variables** drawer, add:
   - **Key**: `NEXT_PUBLIC_OPENWEATHER_API_KEY`
   - **Value**: `your_api_key_here`
5. Click **Deploy**. Vercel will automatically compile the site and host it on a custom subdomain within minutes!

---

## 🏛️ PM Accelerator Information

PM Accelerator is a Boston-based product management training and career acceleration platform helping aspiring professionals develop real-world PM and leadership skills.

- **Corporate Location**: Boston, MA
- **Official Website**: [pmaccelerator.io](https://www.pmaccelerator.io/)

---

## 🎓 Technical Assessment Sign-off

This application represents the final clean optimized dashboard finalized by **Ayyavari Vamshi Krishna** as a **Technical Assessment Submission for the AI/ML Engineering Role** at **PM Accelerator**.

> *"Designed & Developed by Ayyavari Vamshi Krishna"*
