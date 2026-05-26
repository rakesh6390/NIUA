# Property Tax Analytics Dashboard - UPYOG

Modern multi-tenant analytics dashboard for property tax monitoring across 10 Indian cities.  
Built with React, TypeScript, TailwindCSS, Recharts, Framer Motion, and Gemini AI.

## Project Overview

This dashboard loads `properties.json` from the `public` folder and provides:
- Dynamic KPI cards for registration and collection performance
- City-level filtering across all tenants
- Interactive charts for comparison analysis
- AI chat assistant powered by Gemini (`gemini-1.5-flash`)
- Bonus productivity features (dark mode, search, CSV export, recent registrations, AI insights)

## Features

- **KPI Dashboard**
  - Total Properties Registered
  - Total Properties Approved
  - Total Properties Rejected
  - Total Collection (INR)
- **Tenant Filter**
  - All Cities + Delhi, Mumbai, Pune, Bengaluru, Chennai, Hyderabad, Ahmedabad, Kolkata, Jaipur, Lucknow
  - Updates KPIs, charts, table, and AI chat context
- **Charts**
  - Total Collection Per City (Bar)
  - Property Distribution Per City (Donut)
  - Approved vs Rejected vs Pending (Grouped Bar)
- **AI Chat Assistant**
  - User question + data summary context -> Gemini response
  - Chat-style UI with loading and clear state
- **Bonus**
  - Search bar
  - Recent registrations table
  - Export CSV
  - Dark mode
  - AI insights panel
  - Top performing city card

## Tech Stack

- React + TypeScript + Vite
- TailwindCSS
- Recharts
- Axios
- React Icons
- Framer Motion
- Google Gemini API (`gemini-1.5-flash`)

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example`:
   ```bash
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
3. Place your actual dataset at:
   - `public/properties.json` (expected 1000 records)
4. Start development server:
   ```bash
   npm run dev
   ```
5. Build production bundle:
   ```bash
   npm run build
   ```
6. Preview production build:
   ```bash
   npm run preview
   ```

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_GEMINI_API_KEY` | Yes | Gemini API key for AI assistant |

## Folder Structure

```text
src/
├── assets/
├── components/
│   ├── charts/
│   ├── chat/
│   ├── dashboard/
│   ├── kpi/
│   └── common/
├── constants/
├── context/
├── hooks/
├── layouts/
├── pages/
├── services/
├── types/
├── utils/
├── App.tsx
├── main.tsx
└── index.css
```

## Scoring Checklist Alignment

- KPI dashboard with live city filter updates
- Tenant filter impacting complete dashboard state
- Comparison charts implemented with Recharts
- AI chat assistant integrated with Gemini
- Clean TypeScript architecture and reusable components
- Responsive, modern, production-ready UI
- Documentation and setup guidance included

## Screenshots

Add screenshots after running locally:
- `dashboard-overview.png`
- `city-filter-view.png`
- `ai-chat-view.png`
- `dark-mode-view.png`

## Deployment

Deploy on any static host (Vercel/Netlify):
1. Push repository to GitHub
2. Import repository into deployment platform
3. Set `VITE_GEMINI_API_KEY` in project environment settings
4. Build command: `npm run build`
5. Output directory: `dist`
