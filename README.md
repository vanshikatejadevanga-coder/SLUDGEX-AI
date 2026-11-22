# SLUDGEX AI 🏭💧
### Intelligent Industrial Sludge & Effluent Valorization Platform
**Built for the Build 4 Karnataka Hackathon**

---

## 🌟 Executive Overview

**SLUDGEX AI** is a next-generation industrial SaaS platform designed specifically for Karnataka's Common Effluent Treatment Plants (CETPs) and captive ETPs (in Peenya, Doddaballapur, Bommasandra, Nanjangud, and Mangaluru). 

The platform tackles high cake moisture, illegal dumping, KSPCB compliance tracking, toxic heavy-metal leachate risks, and circular economy valorization (cement kiln co-processing, eco-pavers, and bio-CNG).

---

## 🛠️ The Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS (Dark navy `#070C16`, electric teal `#14B8A6`, and cyan `#06B6D4` accents)
- **3D Digital Twin**: Three.js (`@react-three/fiber` + `@react-three/drei`) with animated clarifiers, belt filter press rollers, and decanter centrifuges
- **Analytics & Trends**: Recharts
- **AI Intelligence**: Google Gemini (secure server-side proxy)
- **Persistence & Storage**: Supabase-ready repository adapter pattern
- **Telemetry Streamer**: Real-time deterministic simulator clearly watermarked with `[SIMULATED - DEMO DATA]` badges

---

## 🏛️ The 10 Core Pillars

1. **Plant Intelligence Dashboard**: Real-time feed flow, cake moisture, flocculant dosing, and 5-equipment HUD with live alerts ticker.
2. **Sludge Passport & Form 10 Generator**: Complete chain of custody, chemical fingerprint, and printable KSPCB Form 10 yellow manifest with QR verification.
3. **AI Characterisation**: Multi-axial phenotypic radar, toxicity hazard score, leachability index, and Gemini diagnostic dossier.
4. **Treatment Intelligence**: Colloidal chemistry optimizer for Cationic PAM vs FeCl3 vs Dual polymers, predicting cake dryness and chemical OPEX.
5. **What-if Scenario Simulator**: Interactive techno-economic and carbon trade-off model (thermal drying vs centrifuge vs belt press).
6. **Compliance Guardian**: Real-time KSPCB & CPCB Schedule II threshold validator for Hexavalent Chromium, Lead, Cadmium, and Nickel.
7. **Waste-to-Value**: Industrial symbiosis matcher connecting sludge streams to Karnataka off-takers (cement kilns, eco-pavers, bio-methanation).
8. **3D Digital Twin**: Interactive 3D WebGL factory scene with rotating rake clarifiers, rotating filter press rollers, and interactive sensor hotspot pins.
9. **AI Plant Assistant (Copilot)**: Natural language conversational assistant grounded in ETP SOPs, chemical dosing physics, and KSPCB statutory rules.
10. **Reports & Environmental Analytics**: Audit-ready executive pack, KSPCB Form 4 annual return generator, and CSV exports.

---

## 🚀 Quickstart Guide

### 1. Install & Build Frontend
```bash
npm install
npm run build
npm run dev
```
The app will run at `http://localhost:3000`.

### 2. Run Secure Server Proxy (Optional - For Live Gemini Calls)
```bash
cd server
npm install
node index.js
```
The server will run on port `5000`. Configure your `GEMINI_API_KEY` in `.env`.

---

## ⚖️ Transparent Simulation Notice
In accordance with ethical AI and competition guidelines, all sensor streams, telemetry fluctuations, and manifest serial numbers are simulated demo data designed for the **Build 4 Karnataka** hackathon evaluation.
