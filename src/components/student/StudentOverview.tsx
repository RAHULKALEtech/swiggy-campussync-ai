import React, { useState } from 'react';
import {
  Sparkles,
  Users,
  Clock,
  Award,
  TrendingUp,
  ArrowRight,
  Flame,
  CalendarDays,
  Wallet,
  Play,
  Star,
  Plus,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { DemoBadge, DietBadge, StatusPill } from '../common/UIPrimitives';

export const StudentOverview: React.FC = () => {
  const {
    currentStudent,
    selectedCampus,
    restaurants,
    menuItems,
    squads,
    events,
    offers,
    setStudentTab,
    setActiveSquadId,
    activeSquad,
    addItemToSquad,
    setChallengeModalOpen,
  } = useApp();

  const [quickQuery, setQuickQuery] = useState('');

  const trendingItems = menuItems.filter((m) => m.isTrending).slice(0, 4);
  const affordableItems = menuItems.filter((m) => m.price <= 99).slice(0, 4);
  const restMap = new Map(restaurants.map((r) => [r.id, r]));

  const handleQuickAdd = (itemId: string) => {
    const item = menuItems.find((m) => m.id === itemId);
    const target = activeSquad ?? squads[0];
    if (!item || !target) return;
    addItemToSquad(target.id, {
      memberId: currentStudent.id,
      memberName: currentStudent.name,
      itemId: item.id,
      restaurantId: item.restaurantId,
      itemName: item.name,
      price: item.price,
      quantity: 1,
      dietary: item.dietary,
    });
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl gradient-obsidian text-white p-6 sm:p-8 shadow-glass">
        <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-swiggy-500/20 blur-3xl pointer-events-none" />
        <div className="absolute right-24 -bottom-16 h-48 w-48 rounded-full bg-amber-400/15 blur-2xl pointer-events-none" />

        <div className="relative z-10 grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill-badge bg-swiggy-500/20 text-swiggy-300 border border-swiggy-400/30">
                <Flame className="h-3 w-3" /> {selectedCampus.activeSquadsNow} active squads on campus now
              </span>
              <span className="pill-badge bg-white/10 text-charcoal-200 border border-white/10">
                Demo Campus • Live Simulation
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Hey {currentStudent.name.split(' ')[0]}, ready to eat smarter today?
              </h1>
              <p className="mt-2 text-sm sm:text-[15px] text-charcoal-300 max-w-xl">
                One Campus. One Community. Pool orders with your squad, hit exact class-break windows, and cut delivery fees to ₹0.
              </p>
            </div>

            {/* Quick AI Genie Prompt Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setStudentTab('ai-genie');
              }}
              className="flex flex-col sm:flex-row gap-2 max-w-xl"
            >
              <div className="relative flex-1">
                <Sparkles className="h-4 w-4 text-swiggy-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder='Ask AI Genie: "₹100 filling veg meal under 20 min..."'
                  className="w-full rounded-xl bg-white/10 border border-white/15 pl-10 pr-4 py-3 text-sm text-white placeholder:text-charcoal-300 outline-none focus:bg-white/15 focus:border-swiggy-400 transition"
                />
              </div>
              <button type="submit" className="btn-primary py-3 px-5 shrink-0">
                Ask Genie <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Right Action Card */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/10 border border-white/10 p-4 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-300">Group Savings</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-300">₹{currentStudent.groupSavings}</p>
              <p className="text-[11px] text-charcoal-300 mt-1">Avg {selectedCampus.avgSavingsPercent}% saved/order</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/10 p-4 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-300">Passport Points</p>
              <p className="mt-1 text-2xl font-extrabold text-amber-300">{currentStudent.points}</p>
              <p className="text-[11px] text-charcoal-300 mt-1">{currentStudent.streakDays}-day smart streak</p>
            </div>
            <button
              onClick={() => setChallengeModalOpen(true)}
              className="col-span-2 rounded-2xl gradient-swiggy p-4 flex items-center justify-between gap-3 text-left shadow-glow hover:brightness-105 transition"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-white/85">Signature Pitch Demo</p>
                <p className="text-sm sm:text-base font-extrabold">The 30-Minute Campus Food Challenge</p>
                <p className="text-[11px] text-white/85">Experience 5 students → 1 batch order in 90 seconds</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Play className="h-4 w-4 fill-current text-white" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Quick Action Pills */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Smart Squad Order', sub: `${squads.length} active codes`, icon: <Users className="h-5 w-5" />, tab: 'squad', color: 'bg-swiggy-50 text-swiggy-600' },
          { label: 'Budget Genie', sub: 'Meals from ₹49', icon: <Wallet className="h-5 w-5" />, tab: 'budget', color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Next Lecture Break', sub: '12:50 PM window open', icon: <Clock className="h-5 w-5" />, tab: 'pickup', color: 'bg-sky-50 text-sky-600' },
          { label: 'Food Passport', sub: 'Claim +120 pts today', icon: <Award className="h-5 w-5" />, tab: 'passport', color: 'bg-indigo-50 text-indigo-600' },
        ].map((q) => (
          <button
            key={q.label}
            onClick={() => setStudentTab(q.tab as any)}
            className="card-interactive p-4 flex items-center gap-3 text-left"
          >
            <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${q.color}`}>{q.icon}</div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-charcoal-900 truncate">{q.label}</p>
              <p className="text-xs text-charcoal-500 truncate">{q.sub}</p>
            </div>
          </button>
        ))}
      </section>

      {/* Active Squads + Trending Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Active Group Orders */}
        <section className="lg:col-span-5 card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
                Active Group Orders <DemoBadge label="Live Demo" />
              </h2>
              <p className="text-xs text-charcoal-500">Join with a 5-digit code to waive delivery fee</p>
            </div>
            <button onClick={() => setStudentTab('squad')} className="text-xs font-bold text-swiggy-600 hover:text-swiggy-700">
              Manage →
            </button>
          </div>
          <div className="space-y-3">
            {squads.slice(0, 3).map((sq) => {
              const subtotal = sq.items.reduce((s, i) => s + i.price * i.quantity, 0);
              const hub = selectedCampus.pickupHubs.find((h) => h.id === sq.pickupHubId);
              return (
                <button
                  key={sq.id}
                  onClick={() => {
                    setActiveSquadId(sq.id);
                    setStudentTab('squad');
                  }}
                  className="w-full text-left rounded-2xl border border-charcoal-100 bg-charcoal-50/50 hover:border-swiggy-300 hover:bg-swiggy-50/30 p-3.5 transition space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-extrabold text-charcoal-900">{sq.name}</p>
                      <p className="text-xs text-charcoal-500">
                        Code <span className="font-mono font-bold text-swiggy-600">#{sq.code}</span> • {sq.memberIds.length} students • {hub?.name}
                      </p>
                    </div>
                    <StatusPill status={sq.status} />
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-charcoal-100">
                    <span className="font-semibold text-charcoal-600">Basket: ₹{subtotal}</span>
                    <span className="font-bold text-emerald-600">-{sq.groupDiscountPercent}% Group Off</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Trending Meals on Campus */}
        <section className="lg:col-span-7 card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-swiggy-500" /> Trending Meals Right Now
              </h2>
              <p className="text-xs text-charcoal-500">Most ordered across {selectedCampus.shortName} (demonstration data)</p>
            </div>
            <button onClick={() => setStudentTab('radar')} className="text-xs font-bold text-swiggy-600 hover:text-swiggy-700">
              Open Radar →
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {trendingItems.map((item) => {
              const rest = restMap.get(item.restaurantId);
              return (
                <div key={item.id} className="rounded-2xl border border-charcoal-100 p-3.5 hover:border-swiggy-200 transition flex flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <span className="text-2xl leading-none bg-charcoal-50 h-11 w-11 rounded-xl flex items-center justify-center shrink-0">
                        {item.emoji}
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <DietBadge type={item.dietary} />
                          <span className="text-[10px] font-bold text-amber-600 flex items-center gap-0.5">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {item.rating}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-charcoal-900 leading-snug mt-0.5">{item.name}</h3>
                        <p className="text-[11px] text-charcoal-500">{rest?.name} • {rest?.campusDeliveryMin}m est.</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-charcoal-50">
                    <div>
                      <span className="text-sm font-extrabold text-charcoal-900">₹{item.price}</span>
                      <span className="ml-1.5 text-[11px] text-charcoal-400 line-through">₹{item.originalPrice}</span>
                    </div>
                    <button
                      onClick={() => handleQuickAdd(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-swiggy-50 hover:bg-swiggy-500 text-swiggy-700 hover:text-white px-2.5 py-1.5 text-xs font-bold transition"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Popular Nearby Restaurants */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-charcoal-900">Popular Partner Restaurants</h2>
          <DemoBadge label="Simulated Catalog" />
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-4">
          {restaurants.map((rest) => (
            <div key={rest.id} className="card-interactive overflow-hidden flex flex-col">
              <div className={`h-24 bg-gradient-to-br ${rest.bannerGradient} p-3 flex flex-col justify-between text-white`}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold bg-black/25 backdrop-blur-xs px-2 py-0.5 rounded-full">
                    {rest.studentDiscountPercent}% OFF
                  </span>
                  <span className="text-2xl">{rest.emoji}</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/90">{rest.trendingTag}</span>
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-charcoal-900 leading-tight">{rest.name}</h3>
                  <p className="text-[11px] text-charcoal-500 mt-0.5 line-clamp-1">{rest.cuisine}</p>
                </div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-charcoal-600 pt-2 border-t border-charcoal-50">
                  <span className="flex items-center gap-1 text-emerald-700">
                    <Star className="h-3 w-3 fill-emerald-600 text-emerald-600" /> {rest.rating}
                  </span>
                  <span>{rest.campusDeliveryMin} min</span>
                  <span>₹{rest.priceForTwo}/2</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Row: Affordable Under ₹100 + Upcoming Campus Events & Offers */}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-charcoal-900">Affordable Meals Under ₹100</h2>
            <button onClick={() => setStudentTab('budget')} className="text-xs font-bold text-swiggy-600">
              Budget Genie →
            </button>
          </div>
          <div className="divide-y divide-charcoal-100">
            {affordableItems.map((item) => (
              <div key={item.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xl">{item.emoji}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-charcoal-900 truncate flex items-center gap-1.5">
                      <DietBadge type={item.dietary} /> {item.name}
                    </p>
                    <p className="text-[11px] text-charcoal-500">
                      {restMap.get(item.restaurantId)?.name} • {item.proteinGrams}g protein • {item.prepTimeMin}m prep
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-sm font-extrabold text-emerald-700">₹{item.price}</span>
                  <button onClick={() => handleQuickAdd(item.id)} className="btn-secondary text-[11px] px-2.5 py-1">
                    + Squad
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-6 space-y-4">
          <div className="card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-indigo-600" /> Upcoming Campus Events
              </h2>
              <button onClick={() => setStudentTab('events')} className="text-xs font-bold text-swiggy-600">
                Preorder →
              </button>
            </div>
            <div className="space-y-2.5">
              {events.slice(0, 2).map((evt) => (
                <div key={evt.id} className="rounded-xl bg-charcoal-50 border border-charcoal-100 p-3 flex items-center justify-between gap-3">
                  <div>
                    <span className="pill-badge bg-indigo-100 text-indigo-700 text-[10px] py-0.5">{evt.type}</span>
                    <p className="text-sm font-bold text-charcoal-900 mt-1">{evt.title}</p>
                    <p className="text-[11px] text-charcoal-500">{evt.date} • {evt.location}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-extrabold text-charcoal-900">{evt.preordersCount}</p>
                    <p className="text-[10px] text-charcoal-500">preorders</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-4 bg-gradient-to-r from-swiggy-50 to-amber-50 border-swiggy-200 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-swiggy-700">Available Demo Offer</p>
              <p className="text-sm font-extrabold text-charcoal-900">{offers[0]?.title}</p>
              <p className="text-[11px] text-charcoal-600">Code <code className="font-mono font-bold">{offers[0]?.code}</code> • Prototype reward vault</p>
            </div>
            <button onClick={() => setStudentTab('passport')} className="btn-primary text-xs py-2 shrink-0">
              View Vault
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
