# Swiggy CampusSync AI

> **“One Campus. One Community. Smarter Food Experiences.”**
>
> Proposed intelligent campus food ecosystem for **Swiggy’s Food for Thought 2.0** innovation competition.

---

## Transparency Notice: Real vs. Simulated Functionality

This repository is a complete, interactive, competition-ready prototype. It clearly separates real executable features from simulated integrations:

- **Real / Functional in-browser**:
  - Role-based dashboards (**Student**, **Restaurant Partner**, **Campus Event Organizer**, **Admin / Swiggy Ops**)
  - Full client-side state synced to `localStorage` (with one-click reset)
  - Working 5-digit **Smart Squad** creation, joining, individual cart management, split calculation, status progression synced across Student ↔ Restaurant ↔ Admin
  - **AI Food Genie** constraint parser (budget, prep time, dietary needs, group size, tags) returning structured recommendations & group combos
  - **AI Campus Demand Predictor** interactive simulation engine
  - Live **QR Code generation** (`qrcode.react`) and simulated hub verification
  - **Recharts** visualizations (Area, Bar, Line, Pie charts & Campus Demand Heatmap)
  - Optional zero-dependency Node.js Demo API server (`npm run server`)
- **Simulated / Demonstration Data**:
  - No **Swiggy MCP server** was present in the build runtime (only `google-developer-knowledge` was detected). See [MCP_INTEGRATION.md](./MCP_INTEGRATION.md).
  - All restaurants, menus, prices, order histories, Dineout offers, delivery estimates, and Passport rewards are **labelled demonstration data** — not live Swiggy pricing, inventory, payments, or official coupons.

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run the web application
```bash
npm run dev
```
Open `http://localhost:5173`.

### 3. (Optional) Run the zero-dependency Node.js demo API
```bash
npm run server
```
Exposes `GET /api/health`, `GET /api/squads`, and `POST /api/squads` on `http://localhost:4000`.

### 4. Production build
```bash
npm run build
npm run preview
```

---

## Signature 90-Second Demo: “The 30-Minute Campus Food Challenge”

Click **“90s Challenge”** in the top header (or inside the sidebar) to walk through all 10 steps live:
1. Create a CampusSync Food Squad (`#30599`)
2. Four friends join using the 5-digit invitation code
3. Each student picks an individual meal matching their budget & diet
4. AI validates the group combo & dietary compliance
5. Automatic individual contribution split & ₹0 pooled delivery fee calculation
6. Assign designated Campus Pickup Hub (**CSE Department**)
7. Dispatch simulated order via `swiggyMcpAdapter.simulateSquadCheckout()` (logged in the **Integration Activity Panel**)
8. Restaurant Partner dashboard updates status (`PLACED → PREPARING → AT_HUB`)
9. Students track readiness with a live scannable prototype QR pass
10. Admin Command Center reflects the batched order & impact metrics

---

## Demo Codes You Can Try Immediately
- **Active Squad Codes:** `48291` (CSE Lab Lunch Squad), `73105` (Hostel Block Midnight Cravings), `90412` (Library Study Fuel Crew)
- **Dataset Included:** 1 primary campus (+ 1 preview campus), 5 student profiles, 5 partner restaurants, 20 menu items, 3 active food groups, 4 historical orders, 3 campus events, 4 student communities, 4 break windows, and daily/weekly Food Passport challenges.

---

## Documentation
- [ARCHITECTURE.md](./ARCHITECTURE.md) — System design, data model, state sync, and deployment notes
- [MCP_INTEGRATION.md](./MCP_INTEGRATION.md) — Environment inspection, simulated adapter contract, and live Swiggy MCP swap-in guide
