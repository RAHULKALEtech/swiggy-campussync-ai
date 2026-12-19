# 🍔 Swiggy CampusSync AI

> **“One Campus. One Community. Smarter Food Experiences.”**
>
> An intelligent, community-driven campus food ecosystem built for **Swiggy’s Food for Thought 2.0** innovation competition.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Status](https://img.shields.io/badge/Mode-Interactive_Prototype_(Demo_Data)-FC8019)](./MCP_INTEGRATION.md)
[![License](https://img.shields.io/badge/Competition-Swiggy_Food_for_Thought_2.0-16A34A)](#10-business-case--why-swiggy-should-build-this)

---

## 📑 Table of Contents
1. [The Problem We Identified](#1-the-problem-we-identified)
2. [Our Solution: Swiggy CampusSync AI](#2-our-solution-swiggy-campussync-ai)
3. [Project Working Video & 90-Second Demo Storyboard](#3-project-working-video--90-second-demo-storyboard)
4. [How the Complete System Works (End-to-End Flow)](#4-how-the-complete-system-works-end-to-end-flow)
5. [All Features Across 4 User Roles](#5-all-features-across-4-user-roles)
6. [Signature Demo: “The 30-Minute Campus Food Challenge”](#6-signature-demo-the-30-minute-campus-food-challenge)
7. [Real vs. Simulated Transparency & Swiggy MCP Status](#7-real-vs-simulated-transparency--swiggy-mcp-status)
8. [Tech Stack & Project Structure](#8-tech-stack--project-structure)
9. [Setup, Installation & Running Locally](#9-setup-installation--running-locally)
10. [Business Case & Why Swiggy Should Build This](#10-business-case--why-swiggy-should-build-this)
11. [Production Roadmap](#11-production-roadmap)
12. [Documentation Index](#12-documentation-index)

---

## 1. The Problem We Identified

Indian college campuses represent millions of high-frequency, digitally native eaters — yet existing food delivery workflows treat every student order like an isolated doorstep drop. That creates **four structural pain points**:

| Stakeholder | Core Problem |
| :--- | :--- |
| **College Students** | • **Delivery fees hurt tight budgets:** A ₹35–₹45 solo fee adds 35–50% onto an ₹80–₹100 meal.<br>• **Short class breaks (20–30 min):** Unpredictable prep & gate handoffs make ordering between lectures risky.<br>• **Decision fatigue in groups:** Mixing veg, vegan, egg, non-veg, and different budgets slows group ordering.<br>• **Event queues:** Hackathons, cultural nights, and workshops suffer 30–45 minute stall bottlenecks. |
| **Delivery Partners** | • **Inefficient campus trips:** Five students ordering from the same area at 1:00 PM triggers **5 separate rider trips** instead of 1 batched drop.<br>• **Gate/hostel navigation delays:** Calling individuals across large campuses eats idle time and cuts rider earnings per hour. |
| **Restaurant Partners** | • **Unpredictable spikes:** Lecture-end rushes, exam weeks, rainy evenings, and college fests overwhelm kitchens without advance demand signals.<br>• **Low solo AOV:** Single student orders under ₹100 squeeze unit margins. |
| **Swiggy Ecosystem** | • **Fragmented discovery:** Students rarely connect daily meal orders with **Dineout** squad hangouts, recurring communities, or campus event preorders — missing an early opportunity to build lifelong, high-LTV customers. |

---

## 2. Our Solution: Swiggy CampusSync AI

Instead of building another food delivery clone, **Swiggy CampusSync AI** re-imagines campus food as a **synchronized, community-powered, AI-assisted ecosystem** connecting:

- **Students & Friend Groups** (affordable, fast, social ordering)
- **Local Partner Restaurants** (higher AOV batches + AI demand forecasts)
- **Delivery Partners** (5→1 consolidated campus hub drops)
- **Campus Pickup Hubs** (QR-verified drop racks at Main Gate, CSE Dept, Library, Hostel, Cafeteria)
- **College Event Organizers** (scheduled preorder waves & bulk meal packages)
- **Swiggy Operations & Dineout** (command analytics, heatmaps, and group dining pull)

### Core Pillars
1. **Smart Squad Ordering** — Generate a unique **5-digit code**, let friends add individual meals to a shared cart, automatically split each student’s payable share, apply group discounts, and pool delivery fees to **₹0**.
2. **AI Food Genie** — Natural-language assistant that parses *budget*, *minutes available*, *dietary restrictions*, *group size*, and *nutrition/taste tags*, returning explainable structured recommendations and squad combos.
3. **Budget Genie** — Instant filters for `₹50`, `₹80`, `₹100`, `₹150`, `₹200`, or custom budgets with solo-vs-squad cost comparisons and protein-per-rupee student bundles.
4. **Break-Time Scheduler & Smart Pickup Hub** — Matches verified prep-time windows against class breaks (never promising unsupported delivery times) with an interactive campus hub map and **scannable QR pickup pass**.
5. **Campus Event Mode & Dineout Squad** — Preorder waves for hackathons, fests, workshops, and sports meets, plus student group dining discovery.
6. **AI Campus Demand Predictor & Ops Command** — Forecasts expected order volume, peak windows, squad share, rider batches, and kitchen prep checklists from historical/demo campus signals.

---

## 3. Project Working Video & 90-Second Demo Storyboard

> 🎥 **Working Demo Video:** *No recorded video file is uploaded to this repository yet.*
>
> **How to add your recorded video / walkthrough:**
> Record a 60–90 second screen capture of the running app (clicking **“90s Challenge”** in the header) and replace the block below with your YouTube, Google Drive, Loom, or GitHub-uploaded MP4 link:
>
> ```markdown
> [![Watch Swiggy CampusSync AI Demo](https://img.shields.io/badge/▶_Watch_Full_Demo_Video-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](YOUR_VIDEO_URL_HERE)
> ```

### Ready-to-Record 90-Second Video Script (Matches In-App “90s Challenge”)
| Timestamp | Screen / Action | Narration Key Point |
| :--- | :--- | :--- |
| **0:00 – 0:12** | Student Dashboard Hero | Introduce the tagline & core student problem (delivery fees + short class breaks). |
| **0:12 – 0:25** | Click **AI Food Genie** → prompt *“I have ₹100. Suggest a filling meal.”* | Show structured recommendation with budget fit, prep time, and reason. |
| **0:25 – 0:45** | Click **“90s Challenge”** (Steps 1–5) | Watch Aarav create squad `#30599`, 4 friends join, pick 5 diverse meals/budgets, AI validates the combo, and auto-splits individual payments with ₹0 delivery fee. |
| **0:45 – 1:00** | Challenge Steps 6–7 → **Simulated MCP** panel | Assign **CSE Department Hub** and place the simulated checkout — show live adapter logs transparently separating demo vs. real MCP. |
| **1:00 – 1:12** | Switch Role → **Restaurant Partner** (`Live Squad Orders` + `AI Demand Predictor`) | Accept & advance status (`PREPARING → AT_HUB`). Adjust weather/event sliders to show AI demand forecast updating live. |
| **1:12 – 1:22** | Back to **Student** → **Break-Time & Hub** | Show the scannable QR Pickup Pass and simulate QR verification. |
| **1:22 – 1:30** | Switch Role → **Admin / Swiggy Ops** → **Business Case & Pitch** | Close with Demand Heatmap, 5→1 rider batching economics, and 1,000+ campus scalability. |

---

## 4. How the Complete System Works (End-to-End Flow)

```mermaid
flowchart LR
    S["Student / Squad<br/>(Budget, Diet, Break)"] -->|Ask| AI["AI Food Genie<br/>(Local Demo Engine)"]
    S -->|5-Digit Code| SQ["Smart Squad Cart<br/>(Auto Split + ₹0 Fee)"]
    SQ -->|Assign Hub| HUB["Campus Pickup Hub<br/>(QR Verification)"]
    SQ -->|Adapter Call| MCP["swiggyMcpAdapter.ts<br/>(SIMULATED_DEMO)"]
    MCP -->|Telemetry| LOG["Integration Activity Panel"]
    MCP -->|Batch Order| R["Restaurant Partner<br/>(Status Sync + Demand AI)"]
    R -->|Status Update| HUB
    E["Event Organizer<br/>(Hackathons & Fests)"] -->|Preorder Waves| S
    R & SQ & E --> A["Admin / Swiggy Ops<br/>(Heatmaps & GMV Analytics)"]
```

### Cross-Role Live Synchronization
All four role experiences share one reactive state layer (`src/store/AppContext.tsx`) persisted to `localStorage`:
- Creating or checking out a **Smart Squad** as a Student immediately adds it to the **Restaurant Partner Live Squad Queue** and **Admin Order History**.
- Advancing an order status in **Restaurant Partner** (`OPEN → PLACED → ACCEPTED → PREPARING → PACKED → AT_HUB → DELIVERED`) immediately updates the Student’s **progress stepper** and **QR Hub Pass**.
- Publishing a new event in **Campus Event Organizer** immediately makes its preorder meal packages visible inside **Student → Campus Events**.

---

## 5. All Features Across 4 User Roles

### A. Student Experience (10 Modules)
| Module | What It Does |
| :--- | :--- |
| **Dashboard Overview** | Personalized greeting, campus selector, live active squads count, group savings, Passport points, quick AI Genie search bar, trending meals, nearby partners, under-₹100 picks, upcoming events, and demo offer banner. |
| **AI Food Genie** | Conversational assistant parsing budget, minutes, veg/vegan/non-veg/egg, group size, and tags (`filling`, `high-protein`, `spicy`, `study-fuel`, `sweet`, etc.). Returns match %, price, ETA, explanation, combo bundle, and 1-click **Add to Squad**. |
| **Smart Squad Ordering** | Create a squad with a unique 5-digit code, join via code, copy/share invite, switch members to add individual meals, view live per-member payment split & savings, choose pickup hub, run simulated checkout, track progress stepper, view QR pass, and browse order history. |
| **Budget Genie** | Presets (`₹50`, `₹80`, `₹100`, `₹150`, `₹200`) + custom budget input, dietary filters, protein-per-rupee ranking, student meal bundles, and a **Solo vs. Squad Recharts comparison**. |
| **Campus Food Radar** | Category mix donut chart, top weekly dishes bar chart, time-based picks (`Morning`, `Lunch`, `Evening`, `Night`), and partner student discounts. |
| **Break-Time & Smart Pickup Hub** | Select class-break windows (`Morning Tea`, `Midday Lunch`, `Afternoon Gap`, `Hostel Dinner`) with honest fulfillment verification flags, interactive schematic campus map with 5 clickable hubs, live **QR Code generator**, and simulated **QR scanner verification**. |
| **Food Squad Communities** | Join/leave recurring campus clubs (*Hostel Block B Biryani Club*, *Under-₹100 Smart Eaters*, *Green & Vegan Fuelers*, *2 AM Exam Survival Guild*) with feeds and shared challenges. |
| **Dineout Squad** | Filter student-friendly Dineout partners by group size, compare group offers & ambiance, and simulate slot eligibility (logged in the MCP Activity Panel). |
| **Campus Event Preorders** | Browse college hackathons, cultural nights, sports cups, and workshops; preorder bulk food packs to skip long queues. |
| **Campus Food Passport** | Gamified demo points, streak counter, badges, claimable daily/weekly/milestone challenges, and demo rewards vault *(clearly marked as not officially issued by Swiggy)*. |

### B. Restaurant Partner Dashboard (4 Modules)
- **Partner Analytics:** Total orders today, revenue, average order value, squad volume share, actual vs. AI-predicted hourly demand area chart, and upcoming event demand.
- **Live Squad Orders:** Batch cards showing every member’s item with 1-click status transitions (`Accept Batch → Start Preparing → Mark Packed & Ready → Arrived at Pickup Hub → Complete Handoff`).
- **AI Campus Demand Predictor:** Interactive simulator taking *Day Type*, *Time Window*, *Primary Category*, *Event Scale*, and *Weather* to output expected orders, squad share, peak window, revenue estimate, rider batch count, category chart, and kitchen prep checklist.
- **Menu & Prep Matrix:** SKU table showing student price, prep time, weekly volume, and break-window eligibility.

### C. Campus Event Organizer Console (3 Modules)
- **Events Console:** Active event KPIs, attach rate, expected attendance vs. preorders chart, and venue status.
- **Create Event:** Validated form to publish a new event with custom dates, cutoff, venue, expected attendees, and meal package — instantly live in the Student portal.
- **Bulk Food Packages:** Unit booking tracker with minimum threshold progress bars.

### D. Admin / Swiggy Ops Command Center (4 Modules)
- **Command Center:** Campus-wide demo students, weekly orders, active squads, weekly GMV, total vs. squad order trend line chart, and hub rack utilization bars.
- **Demand Heatmaps:** Day × Time Slot color-coded matrix exposing peak campus clusters.
- **Hubs & Partners Ops:** Hub volume filter (`All` vs `High Utilization`) and partner throughput table.
- **Business Case & Pitch (FFT 2.0):** Executive summary explaining *Why Students Need This*, *Why Swiggy Should Build This*, *Scalable Rollout Playbook*, and illustrative pilot targets.

---

## 6. Signature Demo: “The 30-Minute Campus Food Challenge”

Click **“90s Challenge”** anywhere in the app to run the complete 10-step scenario:

1. **Create Group:** Aarav (`₹100`, veg) starts squad **`#30599`** for his 30-minute break.
2. **4 Friends Join:** Priya (`₹80`, veg), Ananya (`₹150`, vegan), Rohan (`₹200`, non-veg), and Kabir (`₹120`, flex) join using code `30599`.
3. **Select Meals:** All 5 auto-pick matching meals from partner menus.
4. **AI Combo Check:** AI validates individual budget limits, dietary rules, and synced prep window.
5. **Split Calculation:** Calculates each student’s payable share after group discount + **₹0 pooled delivery fee**.
6. **Pickup Hub:** Selects **CSE Department — Turing Block Atrium**.
7. **Send to Partner:** Dispatches via `swiggyMcpAdapter.simulateSquadCheckout()` (logged live).
8. **Kitchen Status:** Restaurant dashboard receives the batch and moves it to `PREPARING` / `AT_HUB`.
9. **QR Tracking:** Generates a live prototype **Hub Pickup QR Code** for host verification.
10. **Admin Analytics:** Updates Order History & Command Center impact metrics (`5→1` rider trips batched).

### Pre-Loaded Active Demo Codes
- **`48291`** — CSE Lab Lunch Squad (3 members, `OPEN`, CSE Department)
- **`73105`** — Hostel Block Midnight Cravings (4 members, `PREPARING`, Hostel Entrance)
- **`90412`** — Library Study Fuel Crew (3 members, `PACKED`, Library)

### Included Demonstration Dataset (`src/data/demoData.ts`)
- **2 Campuses:** NIT Horizon Institute of Technology (primary demo) + Apex University (preview)
- **5 Student Profiles:** Aarav, Ananya, Rohan, Priya, Kabir
- **5 Partner Restaurants:** Campus Bowl Lab, Udupi Byte Express, Wrap & Roll Syndicate, Deccan Squad Biryani, GreenFuel Café & Brews
- **20 Menu Items:** Bowls, Thalis, Wraps & Rolls, Biryani, South Indian, Snacks, Burgers, Healthy, Beverages, Dessert
- **3 Active Squads**, **4 Historical Orders**, **3 Campus Events**, **4 Student Communities**, **4 Class-Break Windows**, **4 Challenges**, and **3 Demo Vault Offers**

---

## 7. Real vs. Simulated Transparency & Swiggy MCP Status

We strictly separate **working software** from **simulated data**:

| Capability | Status | Details |
| :--- | :--- | :--- |
| Role-based UI, routing, forms, validation | ✅ Real | Interactive React + TypeScript app |
| State persistence (`localStorage`) & reset | ✅ Real | Changes persist across browser refreshes |
| AI Food Genie natural-language parsing | ✅ Real (Local) | Deterministic parser (`src/services/aiEngine.ts`); optional LLM hook via `.env` |
| QR Code generation (`qrcode.react`) | ✅ Real | Renders valid scannable QR SVGs encoding demo squad tokens |
| Analytics charts & heatmaps (`recharts`) | ✅ Real Charts / Demo Data | Interactive tooltips on simulated campus datasets |
| Optional Node.js API server | ✅ Real (`server/index.js`) | Zero-dependency HTTP server on port `4000` |
| **Swiggy MCP Server** | ⚠️ Not Connected | Only `google-developer-knowledge` was detected in the build runtime. **Zero MCP tool names or APIs were fabricated.** |
| Live menus, prices, payments & Dineout booking | 🔶 Simulated | Handled by labelled `SIMULATED_DEMO` adapters in `src/services/swiggyMcpAdapter.ts` |
| Campus Food Passport points & codes | 🔶 Prototype Only | Clearly marked as *not officially issued by Swiggy* |

Click **“Simulated MCP”** in the top navigation bar at any time to inspect real-time adapter call logs (`toolName`, `mode`, `status`, `latencyMs`, `payloadPreview`) or run a diagnostic trace.

---

## 8. Tech Stack & Project Structure

- **Frontend:** React 18, TypeScript 5.7, Vite 6
- **Styling:** Tailwind CSS 3.4 (Swiggy orange `#FC8019`, crisp white, deep charcoal `#1A1C26`, selective glassmorphism)
- **Charts:** Recharts 2.15
- **QR Codes:** `qrcode.react` 4.2
- **Icons:** `lucide-react`
- **Persistence:** `localStorage` repository + optional zero-dependency Node.js demo API (`server/index.js`)

```text
swiggy-campussync-ai/
├── server/
│   └── index.js                       # Optional zero-dependency demo REST API (:4000)
├── src/
│   ├── components/
│   │   ├── admin/AdminDashboard.tsx   # Command Center, Heatmaps, Ops, Business Pitch
│   │   ├── common/
│   │   │   ├── McpActivityPanel.tsx   # Live simulated MCP telemetry drawer
│   │   │   └── UIPrimitives.tsx       # Badges, KPI cards, headers, empty states, toasts
│   │   ├── demo/ChallengeModal.tsx    # 90-second 10-step interactive Challenge walkthrough
│   │   ├── layout/AppShell.tsx        # Sidebar, mobile drawer, header, transparency banner
│   │   ├── organizer/OrganizerDashboard.tsx
│   │   ├── restaurant/RestaurantDashboard.tsx
│   │   └── student/
│   │       ├── StudentOverview.tsx
│   │       ├── AiFoodGenieView.tsx
│   │       ├── SmartSquadView.tsx
│   │       ├── BudgetGenieView.tsx
│   │       ├── CampusRadarView.tsx
│   │       ├── BreakTimeAndHubView.tsx
│   │       └── CommunityAndDineoutViews.tsx
│   ├── data/demoData.ts               # Labelled demonstration campus dataset
│   ├── services/
│   │   ├── aiEngine.ts                # AI Food Genie + AI Demand Predictor engine
│   │   ├── storageService.ts          # localStorage wrapper
│   │   └── swiggyMcpAdapter.ts        # Clean boundary for future live Swiggy MCP tools
│   ├── store/AppContext.tsx           # Cross-role reactive state store
│   ├── types.ts                       # TypeScript domain contracts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── ARCHITECTURE.md
├── MCP_INTEGRATION.md
└── README.md
```

---

## 9. Setup, Installation & Running Locally

### Prerequisites
- Node.js 18+ (tested on Node `v24.19.0`)
- npm 9+

### Install & Run
```bash
# 1. Clone the repository
git clone https://github.com/RAHULKALEtech/swiggy-campussync-ai.git
cd swiggy-campussync-ai

# 2. Install dependencies
npm install

# 3. Start the Vite dev server
npm run dev
# Open http://localhost:5173/
```

### Optional Demo Backend API
```bash
npm run server
# Starts on http://localhost:4000
# Endpoints: GET /api/health | GET /api/squads | POST /api/squads
```

### Production Build
```bash
npm run build     # TypeScript check (tsc -b) + Vite production bundle -> dist/
npm run preview   # Preview production build locally
```

---

## 10. Business Case & Why Swiggy Should Build This

### Why Students Need This
- Eliminates punitive solo delivery fees on ₹80–₹120 student meals through pooled **Smart Squad** carts.
- Fits real 20–30 minute lecture breaks using verified prep windows and campus hub pickups.
- Solves dietary & budget friction for friend groups via **AI Food Genie** and **Budget Genie**.

### Why Swiggy Should Build This
- **Unit Economics:** Batching **5 hostel drops into 1 hub trip** dramatically lowers last-mile delivery cost per order.
- **Higher Basket Value:** Pooled orders push average baskets to **3–4× solo size** while keeping per-student prices affordable.
- **Habit & Ecosystem Lock-In:** Captures future high-LTV urban professionals during college and cross-sells them into **Dineout Squad** bookings and campus event catering.

### Scalable Rollout Playbook *(Illustrative Hypotheses)*
- **Phase 1 (Pilot):** 5 residential campuses, 25 student-focused partner kitchens, low-capex QR pickup racks at Main Gate / Hostels / Academic Blocks.
- **Phase 2 (Growth):** Expand **Event Mode** across 50 college fests/hackathons and activate **Dineout Squad** table offers.
- **Phase 3 (Intelligence):** Connect **AI Demand Predictor** directly into live kitchen prep dashboards and rider batch dispatch across 1,000+ campuses.

*(All strategic targets are illustrative competition hypotheses, not verified Swiggy production metrics.)*

---

## 11. Production Roadmap
- [ ] Replace `localStorage` persistence with **Supabase / Firebase** for real-time multi-device squad sync.
- [ ] Wire `src/services/swiggyMcpAdapter.ts` to live, authenticated **Swiggy MCP** tools once provisioned.
- [ ] Route `src/services/aiEngine.ts` through a secure backend proxy calling **Gemini / OpenAI** with structured tool outputs.
- [ ] Integrate UPI/split-pay checkout for individual member settlement.
- [ ] Add live hardware QR/locker verification at campus pickup pods.
- [ ] Deploy public preview URL via **Vercel**, **Netlify**, or **GitHub Pages**.

---

## 12. Documentation Index
- **[Swiggy_CampusSync_AI_Project_Report.pdf](./Swiggy_CampusSync_AI_Project_Report.pdf)** — Complete 6-page competition PDF report (problem statement, real-world examples, existing platform gaps, solution, architecture, 30-Min Challenge math & business case)
- **[README.md](./README.md)** — Full product overview, problem/solution, working flow, demo guide & business case
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** — Technical architecture, state sync & future production hooks
- **[MCP_INTEGRATION.md](./MCP_INTEGRATION.md)** — MCP environment inspection, simulated adapter contract & limitations
- **[.env.example](./.env.example)** — Optional environment variables for future live API integrations

---

Built for **Swiggy Food for Thought 2.0** by [@RAHULKALEtech](https://github.com/RAHULKALEtech).
