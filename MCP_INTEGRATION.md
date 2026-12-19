# Swiggy MCP Integration & Transparency Report

## 1. Environment Inspection Result
During development inside this workspace runtime, the available MCP servers were inspected directly:
- **Detected MCP Server:** `google-developer-knowledge` (documentation search only)
- **Swiggy MCP Server:** **Not detected / Not connected**

In accordance with strict engineering integrity guidelines:
- Zero Swiggy MCP tool names, API endpoints, or schemas were fabricated.
- No fake "live Swiggy order" or "live payment" claims appear anywhere in the UI.

## 2. Simulated Adapter Architecture (`src/services/swiggyMcpAdapter.ts`)
All external food-ecosystem actions flow through a single adapter module that cleanly isolates simulated calls from future live MCP bindings:

| Adapter Method | Current Mode | Description |
| :--- | :--- | :--- |
| `demoAdapter.discoverRestaurants` | `SIMULATED_DEMO` | Filters the 5 demonstration campus partner restaurants |
| `demoAdapter.discoverMenuItems` | `SIMULATED_DEMO` | Filters the 20 demonstration menu items by price & diet |
| `demoAdapter.simulateSquadCheckout` | `SIMULATED_DEMO` (`FALLBACK`) | Generates a `DEMO-SWG-*` reference ID & logs the payload |
| `demoAdapter.checkDineoutEligibility` | `SIMULATED_DEMO` | Checks demo Dineout partner flags and offers |

## 3. Live Integration Activity Panel
Every adapter invocation emits a structured `McpLogEntry` containing:
- `toolName`
- `mode` (`SIMULATED_DEMO`)
- `status` (`SUCCESS`, `FALLBACK`, or `UNAVAILABLE`)
- `latencyMs`
- `summary` and JSON `payloadPreview`

Click the **“Simulated MCP”** button in the top navigation bar at any time to inspect live traces or run a diagnostic probe.

## 4. Limitations & How to Connect Real Swiggy MCP Tools
1. **No live restaurant inventory or pricing:** Add a server-side MCP client configured with Swiggy's actual inspected tool schema when access is granted.
2. **No live order placement or payment capture:** Real checkout requires user authentication, payment gateway tokenization, and official Swiggy order APIs.
3. **No official Swiggy rewards:** Campus Food Passport points and codes (`DEMO-SYNC40`, `DEMO-BREWUP`) are prototype-only incentives.
4. **Dineout booking preview:** `checkDineoutEligibility` simulates slot eligibility; live table booking requires official Dineout MCP/API credentials.
