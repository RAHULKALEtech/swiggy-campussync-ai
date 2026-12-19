import React, { useMemo, useState } from 'react';
import {
  TrendingUp,
  ShoppingBag,
  Users,
  IndianRupee,
  BrainCircuit,
  Clock,
  CheckCircle2,
  ChefHat,
  Package,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';
import { useApp } from '../../store/AppContext';
import { HOURLY_DEMAND_DATA } from '../../data/demoData';
import { DemandPredictionInput, predictCampusDemand } from '../../services/aiEngine';
import { DietBadge, KpiCard, SectionHeader, StatusPill } from '../common/UIPrimitives';
import { OrderStatus } from '../../types';

const NEXT_STATUS: Partial<Record<OrderStatus, { next: OrderStatus; label: string }>> = {
  OPEN: { next: 'ACCEPTED', label: 'Force Accept (Demo)' },
  PLACED: { next: 'ACCEPTED', label: 'Accept Batch' },
  ACCEPTED: { next: 'PREPARING', label: 'Start Preparing' },
  PREPARING: { next: 'PACKED', label: 'Mark Packed & Ready' },
  PACKED: { next: 'AT_HUB', label: 'Arrived at Pickup Hub' },
  AT_HUB: { next: 'DELIVERED', label: 'Complete Handoff' },
};

export const RestaurantDashboard: React.FC = () => {
  const {
    restaurantTab,
    restaurants,
    menuItems,
    squads,
    updateSquadStatus,
    events,
    selectedCampus,
  } = useApp();

  const partner = restaurants[0]; // Campus Bowl Lab primary demo partner
  const partnerMenu = menuItems.filter((m) => m.restaurantId === partner.id);

  // AI Demand Predictor interactive state
  const [predInput, setPredInput] = useState<DemandPredictionInput>({
    dayType: 'Friday',
    timeSlot: 'Lunch (12–2 PM)',
    category: 'Bowls & Thali',
    eventScale: 'Hackathon (320)',
    weather: 'Clear',
  });

  const forecast = useMemo(() => predictCampusDemand(predInput), [predInput]);

  if (restaurantTab === 'orders') {
    return (
      <div className="space-y-6">
        <SectionHeader
          title="Live Squad Order Queue"
          subtitle="Update batch status here — students immediately see live status & QR readiness inside Smart Squad."
          badge="Interactive Sync"
        />
        <div className="grid md:grid-cols-2 gap-4">
          {squads.map((sq) => {
            const total = sq.items.reduce((s, i) => s + i.price * i.quantity, 0);
            const hub = selectedCampus.pickupHubs.find((h) => h.id === sq.pickupHubId);
            const transition = NEXT_STATUS[sq.status];
            return (
              <div key={sq.id} className="card p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs font-extrabold text-swiggy-600">SQUAD #{sq.code}</p>
                    <h3 className="text-base font-extrabold text-charcoal-900">{sq.name}</h3>
                    <p className="text-xs text-charcoal-500 flex items-center gap-2 mt-0.5">
                      <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {hub?.name}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {sq.pickupWindow}</span>
                    </p>
                  </div>
                  <StatusPill status={sq.status} />
                </div>

                <div className="rounded-xl bg-charcoal-50 border border-charcoal-100 divide-y divide-charcoal-100">
                  {sq.items.length === 0 ? (
                    <p className="p-3 text-xs text-charcoal-400">No items in squad yet.</p>
                  ) : (
                    sq.items.map((it) => (
                      <div key={`${it.memberId}-${it.itemId}`} className="px-3 py-2 flex items-center justify-between text-xs">
                        <span className="font-semibold text-charcoal-800 flex items-center gap-1.5">
                          <DietBadge type={it.dietary} /> {it.itemName} ×{it.quantity}
                          <span className="text-charcoal-400">({it.memberName.split(' ')[0]})</span>
                        </span>
                        <span className="font-bold text-charcoal-900">₹{it.price * it.quantity}</span>
                      </div>
                    ))
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-charcoal-400">Batch Value</p>
                    <p className="text-lg font-extrabold text-charcoal-900">₹{total}</p>
                  </div>
                  {transition ? (
                    <button
                      onClick={() => updateSquadStatus(sq.id, transition.next)}
                      className="btn-primary text-xs"
                    >
                      {transition.next === 'PREPARING' && <ChefHat className="h-4 w-4" />}
                      {transition.next === 'PACKED' && <Package className="h-4 w-4" />}
                      {transition.next === 'DELIVERED' && <CheckCircle2 className="h-4 w-4" />}
                      {transition.label}
                    </button>
                  ) : (
                    <span className="pill-badge bg-emerald-50 text-emerald-700">Completed ✓</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (restaurantTab === 'demand') {
    return (
      <div className="space-y-6">
        <SectionHeader
          title="AI Campus Demand Predictor"
          subtitle="Forecast expected order waves, rider batch counts, and kitchen prep recommendations from campus signals."
          badge="Simulated ML Forecast"
        />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Controls */}
          <div className="lg:col-span-4 card p-5 space-y-4">
            <h3 className="text-sm font-extrabold text-charcoal-900 flex items-center gap-2">
              <BrainCircuit className="h-4 w-4 text-indigo-600" /> Forecast Inputs
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-charcoal-600 mb-1 block">Day Type</label>
                <select
                  value={predInput.dayType}
                  onChange={(e) => setPredInput({ ...predInput, dayType: e.target.value as any })}
                  className="input-field py-2 text-xs"
                >
                  {['Weekday', 'Friday', 'Weekend', 'Exam Week'].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-bold text-charcoal-600 mb-1 block">Time Window</label>
                <select
                  value={predInput.timeSlot}
                  onChange={(e) => setPredInput({ ...predInput, timeSlot: e.target.value as any })}
                  className="input-field py-2 text-xs"
                >
                  {[
                    'Morning (8–11 AM)',
                    'Lunch (12–2 PM)',
                    'Break (4–6 PM)',
                    'Dinner (7–10 PM)',
                    'Late Night (10 PM–1 AM)',
                  ].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-bold text-charcoal-600 mb-1 block">Primary Category</label>
                <select
                  value={predInput.category}
                  onChange={(e) => setPredInput({ ...predInput, category: e.target.value })}
                  className="input-field py-2 text-xs"
                >
                  {['All', 'Bowls & Thali', 'Wraps & Rolls', 'Biryani', 'South Indian', 'Healthy & Brews'].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-bold text-charcoal-600 mb-1 block">Upcoming College Event</label>
                <select
                  value={predInput.eventScale}
                  onChange={(e) => setPredInput({ ...predInput, eventScale: e.target.value as any })}
                  className="input-field py-2 text-xs"
                >
                  {['None', 'Small Workshop (80)', 'Hackathon (320)', 'Cultural Fest (1200)'].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-bold text-charcoal-600 mb-1 block">Weather Signal</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['Clear', 'Rainy', 'Hot'] as const).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setPredInput({ ...predInput, weather: w })}
                      className={`rounded-lg py-2 font-bold border transition ${
                        predInput.weather === w ? 'bg-swiggy-500 text-white border-swiggy-500' : 'bg-white text-charcoal-700 border-charcoal-200'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Forecast Outputs */}
          <div className="lg:col-span-8 space-y-4">
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
              <KpiCard label="Expected Orders" value={String(forecast.expectedOrders)} subtext={`Peak: ${forecast.peakWindow}`} icon={<ShoppingBag className="h-5 w-5" />} accent="orange" />
              <KpiCard label="Squad Order Share" value={`${forecast.expectedSquadShare}%`} subtext="Batchable volume" icon={<Users className="h-5 w-5" />} accent="emerald" />
              <KpiCard label="Est. Revenue" value={`₹${forecast.revenueEstimate.toLocaleString('en-IN')}`} subtext="Demo simulation" icon={<IndianRupee className="h-5 w-5" />} accent="indigo" />
              <KpiCard label="Rider Batches" value={String(forecast.riderBatchCount)} subtext="vs. solo dispatch" icon={<TrendingUp className="h-5 w-5" />} accent="charcoal" />
            </div>

            <div className="card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-extrabold text-charcoal-900">Predicted Category Mix</h4>
                <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                  {forecast.confidenceLabel}
                </span>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={forecast.topCategories}>
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(v: number) => [`${v}%`, 'Est. Demand Share']} />
                    <Bar dataKey="share" fill="#4F46E5" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card p-5 bg-gradient-to-br from-swiggy-50/70 to-white border-swiggy-200 space-y-2">
              <h4 className="text-sm font-extrabold text-charcoal-900 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-swiggy-500" /> AI Kitchen Preparation Suggestions
              </h4>
              <ul className="space-y-1.5 text-xs text-charcoal-700">
                {forecast.prepSuggestions.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="h-5 w-5 rounded-full bg-swiggy-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (restaurantTab === 'menu') {
    return (
      <div className="space-y-6">
        <SectionHeader
          title="Menu & Prep-Time Matrix"
          subtitle={`Campus-ready SKUs for ${partner.name} tuned for synchronized class-break batches.`}
          badge="Demo Catalog"
        />
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-charcoal-50 border-b border-charcoal-100 text-charcoal-500 uppercase text-[10px]">
                <tr>
                  <th className="px-4 py-3">Item</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Student Price</th>
                  <th className="px-4 py-3">Prep Time</th>
                  <th className="px-4 py-3">Weekly Orders</th>
                  <th className="px-4 py-3">Break Eligibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-50">
                {partnerMenu.map((item) => (
                  <tr key={item.id} className="hover:bg-charcoal-50/60">
                    <td className="px-4 py-3 font-bold text-charcoal-900 flex items-center gap-2">
                      <DietBadge type={item.dietary} /> {item.emoji} {item.name}
                    </td>
                    <td className="px-4 py-3 text-charcoal-600">{item.category}</td>
                    <td className="px-4 py-3">
                      <span className="font-extrabold text-charcoal-900">₹{item.price}</span>
                      <span className="ml-1.5 text-charcoal-400 line-through">₹{item.originalPrice}</span>
                    </td>
                    <td className="px-4 py-3 font-semibold">{item.prepTimeMin} min</td>
                    <td className="px-4 py-3 font-bold text-swiggy-600">{item.ordersThisWeek}</td>
                    <td className="px-4 py-3">
                      <span className="pill-badge bg-emerald-50 text-emerald-700 text-[10px]">
                        {item.prepTimeMin <= 12 ? 'Break-Ready' : 'Standard Slot'}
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

  // Default: Overview Partner Analytics
  return (
    <div className="space-y-6">
      <SectionHeader
        title={`Partner Dashboard — ${partner.name}`}
        subtitle="Track squad order batches, revenue uplift, peak campus windows, and upcoming event demand spikes."
        badge="Demo Analytics"
      />

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Total Orders Today" value={String(partner.totalOrdersToday)} trend="+18.4%" subtext="vs. last weekday demo" icon={<ShoppingBag className="h-5 w-5" />} accent="orange" />
        <KpiCard label="Revenue Today" value={`₹${partner.revenueToday.toLocaleString('en-IN')}`} trend="+22.1%" subtext="Student discount applied" icon={<IndianRupee className="h-5 w-5" />} accent="emerald" />
        <KpiCard label="Avg Order Value" value={`₹${Math.round(partner.revenueToday / partner.totalOrdersToday)}`} trend="+34% squad" subtext="Pooled vs. solo avg ₹141" icon={<TrendingUp className="h-5 w-5" />} accent="indigo" />
        <KpiCard label="Active Squad Volume" value="68%" trend="Zero fee" subtext={`${squads.length} live demo squads`} icon={<Users className="h-5 w-5" />} accent="charcoal" />
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 card p-5 space-y-3">
          <h3 className="text-base font-extrabold text-charcoal-900">Actual vs. AI-Predicted Peak Windows</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={HOURLY_DEMAND_DATA} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradOrders" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FC8019" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#FC8019" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="gradPred" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ECEEF2" />
                <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #ECEEF2', fontSize: 12 }} />
                <Area type="monotone" dataKey="orders" stroke="#FC8019" strokeWidth={2.5} fill="url(#gradOrders)" name="Demo Orders" />
                <Area type="monotone" dataKey="predicted" stroke="#4F46E5" strokeWidth={2} strokeDasharray="5 4" fill="url(#gradPred)" name="AI Forecast" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 card p-5 space-y-3">
          <h3 className="text-base font-extrabold text-charcoal-900">Upcoming Campus Event Demand</h3>
          <div className="space-y-3">
            {events.map((evt) => (
              <div key={evt.id} className="rounded-xl bg-charcoal-50 border border-charcoal-100 p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="pill-badge bg-indigo-100 text-indigo-700 text-[10px] py-0.5">{evt.type}</span>
                  <span className="text-[11px] font-bold text-emerald-700">{evt.preordersCount} preorders</span>
                </div>
                <p className="text-xs font-extrabold text-charcoal-900">{evt.title}</p>
                <p className="text-[10px] text-charcoal-500">{evt.date} • Est. {evt.expectedAttendees} attendees</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
