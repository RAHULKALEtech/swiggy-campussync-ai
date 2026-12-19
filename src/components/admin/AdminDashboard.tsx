import React, { useState } from 'react';
import {
  Users,
  ShoppingBag,
  IndianRupee,
  MapPin,
  Store,
  TrendingUp,
  Presentation,
  CheckCircle2,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';
import { useApp } from '../../store/AppContext';
import { HEATMAP_DAYS, HEATMAP_MATRIX, HEATMAP_SLOTS, WEEKLY_TREND_DATA } from '../../data/demoData';
import { KpiCard, SectionHeader } from '../common/UIPrimitives';

export const AdminDashboard: React.FC = () => {
  const { adminTab, selectedCampus, students, squads, restaurants, ordersHistory, events } = useApp();
  const [hubFilter, setHubFilter] = useState<'all' | 'high'>('all');

  const totalGmv = ordersHistory.reduce((s, o) => s + o.totalAmount, 0) + 1239500;
  const totalOrdersCount = ordersHistory.length + 5696;
  const activeSquadsCount = squads.filter((s) => s.status !== 'DELIVERED').length;

  const hubChart = selectedCampus.pickupHubs
    .filter((h) => (hubFilter === 'high' ? h.activeOrders >= 10 : true))
    .map((h) => ({ name: h.name, orders: h.activeOrders * 18, capacity: h.capacity * 10 }));

  if (adminTab === 'heatmaps') {
    return (
      <div className="space-y-6">
        <SectionHeader
          title="Campus Food Demand Heatmaps"
          subtitle="Identify high-density delivery surges by day & time window to stage riders and batch pickup hubs proactively."
          badge="Simulated Heatmap"
        />
        <div className="card p-5 overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-1.5">
            <thead>
              <tr>
                <th className="text-left text-xs font-bold text-charcoal-400 p-2">Day / Slot</th>
                {HEATMAP_SLOTS.map((slot) => (
                  <th key={slot} className="text-center text-xs font-bold text-charcoal-500 p-2">
                    {slot}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {HEATMAP_DAYS.map((day, rIdx) => (
                <tr key={day}>
                  <td className="text-xs font-extrabold text-charcoal-800 px-2">{day}</td>
                  {HEATMAP_MATRIX[rIdx].map((val, cIdx) => {
                    const bg =
                      val >= 88
                        ? 'bg-swiggy-600 text-white'
                        : val >= 70
                        ? 'bg-swiggy-400 text-white'
                        : val >= 50
                        ? 'bg-swiggy-200 text-swiggy-900'
                        : 'bg-swiggy-50 text-swiggy-700';
                    return (
                      <td key={cIdx} className={`rounded-xl p-3 text-center text-xs font-extrabold transition hover:scale-105 ${bg}`}>
                        {val}%
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-xs text-charcoal-500">
            Peak density clusters occur during <strong>Lunch (12–2 PM)</strong> and <strong>Friday/Saturday nights (7 PM–1 AM)</strong> — prime windows for CampusSync Hub batching.
          </p>
        </div>
      </div>
    );
  }

  if (adminTab === 'ops') {
    return (
      <div className="space-y-6">
        <SectionHeader
          title="Pickup Hubs & Partner Operations"
          subtitle="Monitor live rack utilization, partner throughput, and squad batching efficiency."
          badge="Demo Ops"
          action={
            <div className="flex gap-1.5">
              <button onClick={() => setHubFilter('all')} className={`rounded-lg px-3 py-1.5 text-xs font-bold ${hubFilter === 'all' ? 'bg-charcoal-900 text-white' : 'bg-white border border-charcoal-200 text-charcoal-600'}`}>
                All Hubs
              </button>
              <button onClick={() => setHubFilter('high')} className={`rounded-lg px-3 py-1.5 text-xs font-bold ${hubFilter === 'high' ? 'bg-swiggy-500 text-white' : 'bg-white border border-charcoal-200 text-charcoal-600'}`}>
                High Utilization
              </button>
            </div>
          }
        />

        <div className="card p-5 space-y-3">
          <h3 className="text-base font-extrabold text-charcoal-900">Hub Order Volume (Weekly Demo)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hubChart}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="orders" fill="#FC8019" radius={[8, 8, 0, 0]} name="Est. Orders" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-charcoal-50 border-b border-charcoal-100 text-charcoal-500 uppercase text-[10px]">
                <tr>
                  <th className="px-4 py-3">Partner</th>
                  <th className="px-4 py-3">Orders Today</th>
                  <th className="px-4 py-3">Revenue Today</th>
                  <th className="px-4 py-3">Avg Prep</th>
                  <th className="px-4 py-3">Demand Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-50">
                {restaurants.map((r) => (
                  <tr key={r.id} className="hover:bg-charcoal-50/50">
                    <td className="px-4 py-3 font-bold text-charcoal-900">{r.emoji} {r.name}</td>
                    <td className="px-4 py-3 font-bold">{r.totalOrdersToday}</td>
                    <td className="px-4 py-3 font-extrabold text-emerald-700">₹{r.revenueToday.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">{r.avgPrepMin} min</td>
                    <td className="px-4 py-3">
                      <span
                        className={`pill-badge text-[10px] ${
                          r.demandLevel === 'Peak'
                            ? 'bg-rose-50 text-rose-700'
                            : r.demandLevel === 'High'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {r.demandLevel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (adminTab === 'pitch') {
    return (
      <div className="space-y-6">
        <SectionHeader
          title="Executive Business Case — Food for Thought 2.0"
          subtitle="Strategic narrative designed for Swiggy product, engineering, and business leadership."
          badge="Illustrative Projections"
        />

        <div className="grid lg:grid-cols-3 gap-5">
          <div className="card p-6 space-y-3 border-t-4 border-t-swiggy-500">
            <span className="pill-badge bg-swiggy-50 text-swiggy-700">01 • WHY STUDENTS NEED THIS</span>
            <h3 className="text-lg font-extrabold text-charcoal-900">Affordability &amp; Short Breaks</h3>
            <ul className="space-y-2 text-xs text-charcoal-600 leading-relaxed">
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-swiggy-500 shrink-0" /> ₹40 solo delivery fees hurt ₹80–₹120 student budgets — Smart Squads pool orders to cut fees to ₹0.</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-swiggy-500 shrink-0" /> 20–30 minute lecture breaks require predictable kitchen prep windows and fast hub pickups.</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-swiggy-500 shrink-0" /> AI Food Genie removes decision fatigue across diverse hostel diets &amp; tight budgets.</li>
            </ul>
          </div>

          <div className="card p-6 space-y-3 border-t-4 border-t-emerald-500">
            <span className="pill-badge bg-emerald-50 text-emerald-700">02 • WHY SWIGGY SHOULD BUILD THIS</span>
            <h3 className="text-lg font-extrabold text-charcoal-900">Unit Economics Breakthrough</h3>
            <ul className="space-y-2 text-xs text-charcoal-600 leading-relaxed">
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> <strong>5→1 Rider Batching:</strong> Consolidating 5 hostel drops into 1 hub trip cuts last-mile rider cost per order sharply.</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> <strong>Higher AOV &amp; Retention:</strong> Group baskets drive 3–4× solo basket sizes and capture future high-LTV earners early.</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> <strong>Cross-Ecosystem Pull:</strong> Funnels student communities directly into Dineout Squad bookings and event catering.</li>
            </ul>
          </div>

          <div className="card p-6 space-y-3 border-t-4 border-t-indigo-500">
            <span className="pill-badge bg-indigo-50 text-indigo-700">03 • SCALABLE BUSINESS MODEL</span>
            <h3 className="text-lg font-extrabold text-charcoal-900">Playbook for 1,000+ Campuses</h3>
            <ul className="space-y-2 text-xs text-charcoal-600 leading-relaxed">
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" /> Low-capex smart pickup racks placed at Main Gate, Hostels &amp; Tech Blocks.</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" /> Event Mode SaaS commission on predictable Hackathon &amp; Cultural Fest bulk waves.</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" /> Modular architecture swaps demo adapters directly for live Swiggy MCP tools.</li>
            </ul>
          </div>
        </div>

        <div className="rounded-3xl gradient-obsidian text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-swiggy-400 text-xs font-bold uppercase tracking-wider">
              <Rocket className="h-4 w-4" /> Illustrative Rollout Phases
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold">From 1 Pilot Campus to National Student Network</h3>
            <p className="text-sm text-charcoal-300">
              Phase 1: 5 residential campuses &amp; 25 partner kitchens • Phase 2: Automated Dineout Squad + Event Mode for 50 fests • Phase 3: AI Demand Prediction synced directly into kitchen prep &amp; rider dispatch.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 shrink-0 w-full md:w-auto">
            <div className="rounded-2xl bg-white/10 p-4 text-center">
              <p className="text-2xl font-extrabold text-swiggy-400">~68%</p>
              <p className="text-[10px] text-charcoal-300 uppercase">Target squad mix*</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 text-center">
              <p className="text-2xl font-extrabold text-emerald-400">3–4×</p>
              <p className="text-[10px] text-charcoal-300 uppercase">Target basket AOV*</p>
            </div>
          </div>
        </div>
        <p className="text-[11px] text-charcoal-400">*All target figures are illustrative competition hypotheses, not verified Swiggy production metrics.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Swiggy Ops Command Center"
        subtitle={`Campus-wide operational telemetry for ${selectedCampus.name}.`}
        badge="Demo Telemetry"
      />

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Registered Demo Students" value={selectedCampus.studentsCount.toLocaleString('en-IN')} subtext={`${students.length} interactive profiles`} trend="+14.2%" icon={<Users className="h-5 w-5" />} accent="orange" />
        <KpiCard label="Total Orders (Week)" value={totalOrdersCount.toLocaleString('en-IN')} subtext={`${ordersHistory.length} live session orders`} trend="+21.6%" icon={<ShoppingBag className="h-5 w-5" />} accent="emerald" />
        <KpiCard label="Active Food Squads" value={String(activeSquadsCount)} subtext="Syncing to pickup hubs" icon={<ShieldCheck className="h-5 w-5" />} accent="indigo" />
        <KpiCard label="Weekly GMV (Demo)" value={`₹${totalGmv.toLocaleString('en-IN')}`} subtext={`${restaurants.length} partner kitchens`} trend="+26.4%" icon={<IndianRupee className="h-5 w-5" />} accent="charcoal" />
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 card p-5 space-y-3">
          <h3 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-swiggy-500" /> Weekly Total vs. Squad Order Trends
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={WEEKLY_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ECEEF2" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Line type="monotone" dataKey="orders" stroke="#1A1C26" strokeWidth={2.5} dot={{ r: 4 }} name="Total Orders" />
                <Line type="monotone" dataKey="squadOrders" stroke="#FC8019" strokeWidth={2.5} dot={{ r: 4 }} name="Squad Orders" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 card p-5 space-y-3">
          <h3 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-swiggy-500" /> Top Pickup Hubs
          </h3>
          <div className="space-y-2.5">
            {selectedCampus.pickupHubs.map((hub) => {
              const util = Math.round((hub.activeOrders / hub.capacity) * 100);
              return (
                <div key={hub.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-charcoal-800">{hub.name}</span>
                    <span className="text-charcoal-500">{hub.activeOrders}/{hub.capacity} racks ({util}%)</span>
                  </div>
                  <div className="h-2 rounded-full bg-charcoal-100 overflow-hidden">
                    <div className="h-full bg-swiggy-500 rounded-full" style={{ width: `${util}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="pt-3 border-t border-charcoal-100 flex items-center justify-between text-xs">
            <span className="text-charcoal-500 flex items-center gap-1"><Store className="h-3.5 w-3.5" /> Live Events: {events.length}</span>
            <span className="font-bold text-indigo-600 flex items-center gap-1"><Presentation className="h-3.5 w-3.5" /> See Pitch Tab</span>
          </div>
        </div>
      </div>
    </div>
  );
};
