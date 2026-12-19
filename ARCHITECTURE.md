# Architecture — Swiggy CampusSync AI

## High-Level Stack
- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS v3 (Swiggy-inspired `#FC8019` orange, crisp white, and `#1A1C26` dark charcoal with selective glassmorphism)
- **Visualization:** Recharts (`AreaChart`, `BarChart`, `LineChart`, `PieChart`)
- **QR Verification:** `qrcode.react` (`QRCodeSVG`)
- **Icons:** `lucide-react`
- **Persistence:** Client-side `localStorage` repository (`src/services/storageService.ts`) with full reset capability
- **Optional Demo Backend:** Zero-dependency Node.js HTTP server (`server/index.js`) providing `/api/health` and `/api/squads`

## Directory Layout
```text
src/
├── components/
│   ├── admin/          # Command Center, Demand Heatmaps, Hub/Partner Ops, Business Case Pitch
│   ├── common/         # Shared UI primitives & Integration Activity Panel
│   ├── demo/           # "The 30-Minute Campus Food Challenge" 10-step interactive walkthrough
│   ├── layout/         # Role-based AppShell (desktop sidebar, glass header, mobile drawer)
│   ├── organizer/      # Campus Event Console, Create Event Form, Bulk Food Packages
│   ├── restaurant/     # Partner Analytics, Live Squad Queue, AI Demand Predictor, Menu Matrix
│   └── student/        # Overview, AI Food Genie, Smart Squad, Budget Genie, Food Radar,
│                       # Break-Time & Pickup Hub, Communities, Dineout Squad, Events, Passport
├── data/
│   └── demoData.ts     # Labelled demonstration campus, student, restaurant, menu & analytics data
├── services/
│   ├── aiEngine.ts     # Local deterministic AI Food Genie + AI Campus Demand Predictor
│   ├── storageService.ts
│   └── swiggyMcpAdapter.ts  # Transparent adapter separating demo data from future live MCP tools
├── store/
│   └── AppContext.tsx  # Centralized reactive state syncing Student ↔ Restaurant ↔ Organizer ↔ Admin
└── types.ts            # Shared TypeScript domain contracts
```

## Cross-Role State Synchronization
All four roles read and mutate the same reactive `AppContext`:
- A student creating/checking out a **Smart Squad** immediately populates the **Restaurant Partner Live Squad Queue** and **Admin Order History**.
- A restaurant updating order status (`PLACED → ACCEPTED → PREPARING → PACKED → AT_HUB → DELIVERED`) immediately updates the student's **progress stepper** and **QR Hub Pass**.
- An event organizer publishing a new event immediately exposes its preorder packages in **Student → Campus Events**.

## Future Production Architecture Hooks
- Replace `src/services/storageService.ts` with Supabase or Firebase Firestore (using environment keys in `.env`).
- Swap `src/services/aiEngine.ts` to call a secure backend proxy invoking Gemini/OpenAI with the structured schema already defined in `AiGenieMessage`.
- Wire `src/services/swiggyMcpAdapter.ts` to real Swiggy MCP tool endpoints once provisioned.
