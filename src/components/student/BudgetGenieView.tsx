import React, { useMemo, useState } from 'react';
import { Wallet, Plus, Users, ArrowDownRight, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useApp } from '../../store/AppContext';
import { DietBadge, EmptyState, SectionHeader } from '../common/UIPrimitives';

const PRESETS = [50, 80, 100, 150, 200];

export const BudgetGenieView: React.FC = () => {
  const { menuItems, restaurants, activeSquad, squads, currentStudent, addItemToSquad } = useApp();
  const [budget, setBudget] = useState(100);
  const [customBudget, setCustomBudget] = useState('100');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'vegan' | 'non-veg'>('all');

  const restMap = useMemo(() => new Map(restaurants.map((r) => [r.id, r])), [restaurants]);

  const matchingItems = useMemo(
    () =>
      menuItems
        .filter((m) => m.price <= budget)
        .filter((m) => {
          if (dietFilter === 'veg') return m.dietary === 'veg' || m.dietary === 'vegan';
          if (dietFilter === 'vegan') return m.dietary === 'vegan';
          if (dietFilter === 'non-veg') return m.dietary === 'non-veg';
          return true;
        })
        .sort((a, b) => b.proteinGrams / Math.max(1, b.price) - a.proteinGrams / Math.max(1, a.price)),
    [menuItems, budget, dietFilter],
  );

  // Build smart solo vs squad comparison
  const comparisonData = useMemo(() => {
    const baseItemPrice = Math.min(budget, 120);
    const soloTotal = baseItemPrice + 40; // delivery fee
    const squadDiscounted = Math.round(baseItemPrice * 0.88); // 12% group off, ₹0 delivery
    return [
      { label: 'Solo Order (+₹40 fee)', cost: soloTotal, color: '#686B78' },
      { label: 'Duo Squad (Split fee)', cost: baseItemPrice + 20, color: '#FFB57A' },
      { label: '4-Member CampusSync', cost: squadDiscounted, color: '#FC8019' },
    ];
  }, [budget]);

  const combos = useMemo(() => {
    const affordable = menuItems.filter((m) => m.price <= budget);
    const drink = menuItems.find((m) => m.category === 'Beverages' && m.price <= 65);
    const main = affordable.find((m) => m.isFilling && m.price + (drink?.price ?? 0) <= budget + 15);
    return [
      {
        title: 'Lecture Sprint Value Combo',
        items: [main?.name ?? 'Chole Kulche Value Box', drink?.name ?? 'Filter Coffee + Medu Vada Duo'],
        soloPrice: (main?.originalPrice ?? 99) + (drink?.originalPrice ?? 79),
        squadPrice: Math.round(((main?.price ?? 79) + (drink?.price ?? 59)) * 0.88),
      },
      {
        title: 'Protein-Per-Rupee Study Pack',
        items: ['Rajma Chawal Power Bowl (18g P)', 'Berry Overnight Oats Jar (11g P)'],
        soloPrice: 225,
        squadPrice: 153,
      },
    ];
  }, [menuItems, budget]);

  const targetSquad = activeSquad ?? squads[0];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Budget Genie"
        subtitle="Stretch every rupee with smart student combos, discount comparisons, and solo vs. squad savings math."
        badge="Demo Prices"
      />

      {/* Budget Selector Bar */}
      <div className="card p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-charcoal-400 flex items-center gap-1.5">
              <Wallet className="h-3.5 w-3.5 text-swiggy-500" /> Choose Your Meal Budget
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setBudget(p);
                    setCustomBudget(String(p));
                  }}
                  className={`rounded-xl px-4 py-2 text-sm font-extrabold border transition ${
                    budget === p
                      ? 'bg-swiggy-500 text-white border-swiggy-500 shadow-glow'
                      : 'bg-white text-charcoal-800 border-charcoal-200 hover:border-swiggy-300'
                  }`}
                >
                  ₹{p}
                </button>
              ))}
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-charcoal-500 pl-2">Custom ₹</span>
                <input
                  type="number"
                  min={40}
                  max={500}
                  value={customBudget}
                  onChange={(e) => {
                    setCustomBudget(e.target.value);
                    const n = parseInt(e.target.value, 10);
                    if (!Number.isNaN(n) && n >= 40) setBudget(Math.min(500, n));
                  }}
                  className="input-field w-24 py-2 font-bold"
                />
              </div>
            </div>
          </div>

          {/* Dietary Filter */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-charcoal-400">Dietary Preference</p>
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'veg', 'vegan', 'non-veg'] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setDietFilter(d)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold border capitalize transition ${
                    dietFilter === d
                      ? 'bg-charcoal-900 text-white border-charcoal-900'
                      : 'bg-white text-charcoal-600 border-charcoal-200 hover:bg-charcoal-50'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Solo vs Group Chart + Combos */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-charcoal-900 flex items-center gap-1.5">
              <Users className="h-4 w-4 text-swiggy-500" /> Solo vs. Squad Cost / Student
            </h3>
            <span className="pill-badge bg-emerald-50 text-emerald-700">
              <ArrowDownRight className="h-3 w-3" /> Save ₹{comparisonData[0].cost - comparisonData[2].cost}
            </span>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#686B78' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(v: number) => [`₹${v}`, 'Effective Cost']}
                  contentStyle={{ borderRadius: 12, border: '1px solid #ECEEF2', fontSize: 12 }}
                />
                <Bar dataKey="cost" radius={[10, 10, 0, 0]}>
                  {comparisonData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] text-charcoal-500">
            Pooling with 3+ students waives the ₹40 demo delivery fee and unlocks 12% partner squad pricing.
          </p>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {combos.map((cb) => (
            <div key={cb.title} className="card p-5 border-swiggy-100 bg-gradient-to-br from-white to-swiggy-50/40 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <span className="pill-badge bg-swiggy-100 text-swiggy-700 text-[10px]">
                  <Sparkles className="h-3 w-3" /> Student Bundle
                </span>
                <h4 className="text-base font-extrabold text-charcoal-900">{cb.title}</h4>
                <ul className="text-xs text-charcoal-600 space-y-1 list-disc pl-4">
                  {cb.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
              <div className="flex items-end justify-between pt-3 border-t border-charcoal-100">
                <div>
                  <p className="text-[11px] text-charcoal-400 line-through">Regular ₹{cb.soloPrice}</p>
                  <p className="text-xl font-extrabold text-emerald-700">₹{cb.squadPrice}</p>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                  Save ₹{cb.soloPrice - cb.squadPrice}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Matching Meals Grid */}
      <div>
        <h3 className="text-base font-extrabold text-charcoal-900 mb-3">
          {matchingItems.length} Meals Within ₹{budget}
        </h3>
        {matchingItems.length === 0 ? (
          <EmptyState
            title="No meals under this budget yet"
            description="Try increasing your budget to ₹80 or ₹100, or switch the dietary filter to All."
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {matchingItems.map((item) => {
              const rest = restMap.get(item.restaurantId);
              const pctSaved = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
              return (
                <div key={item.id} className="card-interactive p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-2xl h-11 w-11 rounded-xl bg-charcoal-50 flex items-center justify-center">
                        {item.emoji}
                      </span>
                      <span className="pill-badge bg-emerald-50 text-emerald-700 text-[10px]">{pctSaved}% off</span>
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-charcoal-900 flex items-center gap-1.5">
                        <DietBadge type={item.dietary} /> {item.name}
                      </p>
                      <p className="text-[11px] text-charcoal-500 mt-0.5">{rest?.name}</p>
                      <p className="text-xs text-charcoal-600 mt-1 line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                  <div className="space-y-2 pt-2 border-t border-charcoal-50">
                    <div className="flex items-center justify-between text-[11px] text-charcoal-500">
                      <span>{item.calories} kcal • {item.proteinGrams}g P</span>
                      <span>{item.prepTimeMin}m prep</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-base font-extrabold text-charcoal-900">₹{item.price}</span>
                        <span className="ml-1.5 text-xs text-charcoal-400 line-through">₹{item.originalPrice}</span>
                      </div>
                      <button
                        onClick={() =>
                          targetSquad &&
                          addItemToSquad(targetSquad.id, {
                            memberId: currentStudent.id,
                            memberName: currentStudent.name,
                            itemId: item.id,
                            restaurantId: item.restaurantId,
                            itemName: item.name,
                            price: item.price,
                            quantity: 1,
                            dietary: item.dietary,
                          })
                        }
                        className="btn-primary text-xs px-3 py-1.5"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
