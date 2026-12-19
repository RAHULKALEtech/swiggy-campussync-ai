import React, { useState } from 'react';
import { Flame, Star, Sparkles, Tag, Clock } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { useApp } from '../../store/AppContext';
import { CATEGORY_MIX_DATA } from '../../data/demoData';
import { DietBadge, SectionHeader } from '../common/UIPrimitives';

export const CampusRadarView: React.FC = () => {
  const { menuItems, restaurants, selectedCampus } = useApp();
  const [slot, setSlot] = useState<'morning' | 'lunch' | 'evening' | 'night'>('lunch');

  const slotLabel = {
    morning: 'Morning Lecture Fuel (8–11 AM)',
    lunch: 'Peak Lunch Wave (12–2 PM)',
    evening: 'Post-Lab Hangout (4–7 PM)',
    night: 'Hostel Late Night (9 PM–1 AM)',
  };

  const timePicks = menuItems
    .filter((m) => {
      if (slot === 'morning') return m.category === 'South Indian' || m.tags.includes('breakfast');
      if (slot === 'lunch') return m.category === 'Bowls' || m.category === 'Thali' || m.isFilling;
      if (slot === 'evening') return m.category === 'Wraps & Rolls' || m.category === 'Snacks' || m.category === 'Burgers';
      return m.category === 'Biryani' || m.category === 'Dessert' || m.tags.includes('late-night');
    })
    .slice(0, 4);

  const topOrdersBar = [...menuItems]
    .sort((a, b) => b.ordersThisWeek - a.ordersThisWeek)
    .slice(0, 6)
    .map((m) => ({ name: m.name.split(' ').slice(0, 2).join(' '), orders: m.ordersThisWeek }));

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Campus Food Radar"
        subtitle={`Real-time simulated discovery across ${selectedCampus.name} — trending meals, category popularity, and partner promos.`}
        badge="Simulated Radar"
      />

      {/* Charts Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 card p-5 space-y-3">
          <h3 className="text-sm font-extrabold text-charcoal-900">Most Ordered Categories (Demo Share)</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={CATEGORY_MIX_DATA} dataKey="value" nameKey="name" innerRadius={56} outerRadius={86} paddingAngle={3}>
                  {CATEGORY_MIX_DATA.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => [`${v}%`, 'Share']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {CATEGORY_MIX_DATA.map((c) => (
              <div key={c.name} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                <span className="text-charcoal-600 truncate">{c.name}</span>
                <span className="ml-auto font-bold text-charcoal-900">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 card p-5 space-y-3">
          <h3 className="text-sm font-extrabold text-charcoal-900 flex items-center gap-1.5">
            <Flame className="h-4 w-4 text-swiggy-500" /> Top Weekly Dishes on Campus
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topOrdersBar} layout="vertical" margin={{ left: 8, right: 16 }}>
                <XAxis type="number" tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 11, fill: '#282C3F', fontWeight: 600 }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v: number) => [`${v} orders`, 'Weekly Demo Volume']} />
                <Bar dataKey="orders" fill="#FC8019" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Time-Based Recommendations */}
      <div className="card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
              <Clock className="h-4 w-4 text-swiggy-500" /> Time-Based Campus Picks
            </h3>
            <p className="text-xs text-charcoal-500">{slotLabel[slot]}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['morning', 'lunch', 'evening', 'night'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSlot(s)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition ${
                  slot === s ? 'bg-swiggy-500 text-white' : 'bg-charcoal-100 text-charcoal-600 hover:bg-charcoal-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {timePicks.map((item) => (
            <div key={item.id} className="rounded-2xl border border-charcoal-100 bg-charcoal-50/50 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl">{item.emoji}</span>
                <span className="text-[11px] font-bold text-amber-600 flex items-center gap-0.5">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {item.rating}
                </span>
              </div>
              <p className="text-xs font-extrabold text-charcoal-900 flex items-center gap-1.5">
                <DietBadge type={item.dietary} /> {item.name}
              </p>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="font-extrabold text-charcoal-900">₹{item.price}</span>
                <span className="text-charcoal-500">{item.ordersThisWeek}/wk</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Partner Promotions & Discoveries */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {restaurants.map((rest) => (
          <div key={rest.id} className="card p-4 flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${rest.bannerGradient} flex items-center justify-center text-2xl shrink-0`}>
                {rest.emoji}
              </div>
              <div>
                <p className="text-sm font-extrabold text-charcoal-900">{rest.name}</p>
                <p className="text-[11px] text-charcoal-500">{rest.cuisine}</p>
                <span className="mt-1 inline-flex pill-badge bg-swiggy-50 text-swiggy-700 text-[10px]">
                  <Tag className="h-2.5 w-2.5" /> {rest.studentDiscountPercent}% Student Off • Free @ {rest.minGroupSizeForFreeDelivery}+
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-charcoal-600 pt-2 border-t border-charcoal-50">
              <span className="flex items-center gap-1 font-semibold"><Sparkles className="h-3.5 w-3.5 text-indigo-500" /> Demand: {rest.demandLevel}</span>
              <span className="font-bold">{rest.campusDeliveryMin} min est.</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
