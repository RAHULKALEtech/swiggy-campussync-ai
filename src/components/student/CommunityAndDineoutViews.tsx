import React, { useState } from 'react';
import {
  Users,
  CalendarClock,
  Trophy,
  UtensilsCrossed,
  Star,
  CalendarDays,
  MapPin,
  Award,
  Gift,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { swiggyMcpAdapter } from '../../services/swiggyMcpAdapter';
import { DemoBadge, SectionHeader } from '../common/UIPrimitives';

/* ---------------- COMMUNITIES ---------------- */
export const CommunityView: React.FC = () => {
  const { communities, toggleCommunityJoin, pushToast } = useApp();
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Food Squad Communities"
        subtitle="Join recurring campus meal clubs, tackle shared food challenges, and organize weekly group drops."
        badge="Demo Communities"
      />
      <div className="grid md:grid-cols-2 gap-4">
        {communities.map((c) => (
          <div key={c.id} className="card p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="h-12 w-12 rounded-2xl bg-swiggy-50 flex items-center justify-center text-2xl shrink-0">
                    {c.badgeEmoji}
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-charcoal-900">{c.name}</h3>
                    <p className="text-xs text-charcoal-500 flex items-center gap-2">
                      <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {c.membersCount} students</span>
                      <span className="pill-badge bg-charcoal-100 text-charcoal-700 text-[10px] py-0.5">{c.category}</span>
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-charcoal-600">{c.description}</p>
              <div className="rounded-xl bg-charcoal-50 border border-charcoal-100 p-3 space-y-1.5 text-xs">
                <p className="flex items-center gap-1.5 font-semibold text-charcoal-800">
                  <CalendarClock className="h-3.5 w-3.5 text-swiggy-500" /> {c.recurringSchedule}
                </p>
                <p className="flex items-center gap-1.5 text-charcoal-600">
                  <Trophy className="h-3.5 w-3.5 text-amber-500" /> Challenge: {c.activeChallenge}
                </p>
                <p className="text-[11px] text-indigo-700 font-medium">Feed: {c.recentActivity}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleCommunityJoin(c.id)}
                className={c.joined ? 'btn-secondary flex-1 text-xs' : 'btn-primary flex-1 text-xs'}
              >
                {c.joined ? 'Joined ✓ (Leave)' : 'Join Community'}
              </button>
              <button
                onClick={() => pushToast('Friend invite copied (demo)', `Share ${c.name} link with classmates`, 'info')}
                className="btn-secondary text-xs"
              >
                Invite
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- DINEOUT SQUAD ---------------- */
export const DineoutSquadView: React.FC = () => {
  const { restaurants, pushToast } = useApp();
  const [groupSize, setGroupSize] = useState(4);
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const dineoutPartners = restaurants.filter((r) => r.isDineoutPartner);

  const handleCheckSlot = async (restId: string, name: string) => {
    setCheckingId(restId);
    const res = await swiggyMcpAdapter.checkDineoutEligibility(restId, groupSize);
    setCheckingId(null);
    pushToast(
      res.eligible ? `Demo Dineout Slot Open: ${name}` : 'Not available',
      `Group of ${groupSize} • Logged in Simulated MCP Activity Panel`,
      res.eligible ? 'success' : 'warning',
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Dineout Squad"
        subtitle="Discover student-friendly hangout spots, compare group dining offers, and preview supported Dineout booking flows."
        badge="Simulated Dineout"
        action={
          <div className="flex items-center gap-2 bg-white border border-charcoal-200 rounded-xl px-3 py-1.5 text-xs font-bold">
            <Users className="h-4 w-4 text-swiggy-500" />
            <span>Squad Size:</span>
            <select
              value={groupSize}
              onChange={(e) => setGroupSize(Number(e.target.value))}
              className="outline-none bg-transparent text-swiggy-600 cursor-pointer"
            >
              {[2, 3, 4, 6, 8].map((n) => (
                <option key={n} value={n}>
                  {n} students
                </option>
              ))}
            </select>
          </div>
        }
      />

      <div className="grid md:grid-cols-3 gap-5">
        {dineoutPartners.map((rest) => (
          <div key={rest.id} className="card overflow-hidden flex flex-col">
            <div className={`h-32 bg-gradient-to-br ${rest.bannerGradient} p-4 flex flex-col justify-between text-white`}>
              <div className="flex justify-between items-start">
                <span className="pill-badge bg-black/25 text-white text-[10px]">Dineout Partner (Demo)</span>
                <span className="text-3xl">{rest.emoji}</span>
              </div>
              <div>
                <h3 className="text-lg font-extrabold">{rest.name}</h3>
                <p className="text-xs text-white/85">{rest.distanceKm} km from Main Gate</p>
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs text-charcoal-600">{rest.dineoutAmbiance}</p>
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-xs font-bold text-emerald-800">
                  {rest.dineoutOffer}
                </div>
                <div className="flex items-center justify-between text-xs text-charcoal-500 pt-1">
                  <span className="flex items-center gap-1 font-bold text-charcoal-800">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {rest.rating}
                  </span>
                  <span>~₹{Math.round(rest.priceForTwo / 2)} / student</span>
                </div>
              </div>
              <button
                onClick={() => handleCheckSlot(rest.id, rest.name)}
                disabled={checkingId === rest.id}
                className="btn-primary w-full text-xs"
              >
                <UtensilsCrossed className="h-3.5 w-3.5" />
                {checkingId === rest.id ? 'Checking Demo Slot...' : `Plan Table for ${groupSize}`}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- STUDENT EVENTS ---------------- */
export const StudentEventsView: React.FC = () => {
  const { events, bookEventPackage } = useApp();
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Campus Event Preorders"
        subtitle="Skip long fest and hackathon food queues by preordering synchronized event meal packages."
        badge="Demo Events"
      />
      <div className="space-y-5">
        {events.map((evt) => (
          <div key={evt.id} className="card p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="pill-badge bg-indigo-50 text-indigo-700 border border-indigo-200">{evt.type}</span>
                  <span
                    className={`pill-badge ${
                      evt.status === 'LIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {evt.status}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-charcoal-900 mt-2">{evt.title}</h3>
                <p className="text-sm text-charcoal-600 mt-0.5">{evt.description}</p>
                <div className="flex flex-wrap gap-3 text-xs text-charcoal-500 mt-2">
                  <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> {evt.date} ({evt.timeWindow})</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {evt.location}</span>
                </div>
              </div>
              <div className="rounded-xl bg-charcoal-50 border border-charcoal-100 p-3 text-center shrink-0 min-w-[130px]">
                <p className="text-2xl font-extrabold text-charcoal-900">{evt.preordersCount}</p>
                <p className="text-[10px] font-semibold text-charcoal-500 uppercase">Booked / {evt.expectedAttendees}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3 pt-2 border-t border-charcoal-100">
              {evt.packages.map((pkg) => (
                <div key={pkg.id} className="rounded-xl border border-charcoal-100 bg-charcoal-50/50 p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-extrabold text-charcoal-900">{pkg.name}</p>
                    <p className="text-xs text-charcoal-600 mt-0.5">{pkg.itemsIncluded.join(' • ')}</p>
                    <p className="text-[11px] font-bold text-swiggy-600 mt-1">
                      ₹{pkg.pricePerHead} / head • {pkg.bookedUnits} booked
                    </p>
                  </div>
                  <button
                    onClick={() => bookEventPackage(evt.id, pkg.id, 1)}
                    className="btn-primary text-xs shrink-0"
                  >
                    Preorder
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- FOOD PASSPORT ---------------- */
export const PassportView: React.FC = () => {
  const { currentStudent, challenges, claimChallenge, offers, redeemOffer } = useApp();
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Campus Food Passport"
        subtitle="Gamified campus exploration & group ordering rewards (configurable prototype system — not officially issued by Swiggy)."
        badge="Prototype Rewards"
      />

      {/* Profile Summary */}
      <div className="rounded-3xl gradient-obsidian text-white p-6 grid sm:grid-cols-3 gap-4 items-center">
        <div className="sm:col-span-2 flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl gradient-swiggy flex items-center justify-center text-2xl font-extrabold shadow-glow">
            {currentStudent.avatarInitials}
          </div>
          <div>
            <p className="text-xs text-swiggy-300 font-bold uppercase tracking-wider">Campus Explorer Tier</p>
            <h3 className="text-xl sm:text-2xl font-extrabold">{currentStudent.name}</h3>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {currentStudent.badges.map((b) => (
                <span key={b} className="pill-badge bg-white/10 text-amber-300 border border-white/15 text-[10px]">
                  <Award className="h-3 w-3" /> {b}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-center">
          <p className="text-xs text-charcoal-300 uppercase font-semibold">Demo Points Balance</p>
          <p className="text-3xl font-extrabold text-amber-300 mt-1">{currentStudent.points}</p>
          <p className="text-[11px] text-emerald-300 mt-0.5">{currentStudent.streakDays}-day active streak</p>
        </div>
      </div>

      {/* Challenges */}
      <section className="space-y-3">
        <h3 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-swiggy-500" /> Daily &amp; Weekly Challenges
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {challenges.map((ch) => {
            const pct = Math.min(100, Math.round((ch.progress / ch.target) * 100));
            const done = ch.progress >= ch.target;
            return (
              <div key={ch.id} className="card p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl h-11 w-11 rounded-xl bg-charcoal-50 flex items-center justify-center">{ch.badgeIcon}</span>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-swiggy-600">{ch.type}</span>
                      <h4 className="text-sm font-extrabold text-charcoal-900">{ch.title}</h4>
                    </div>
                  </div>
                  <span className="pill-badge bg-amber-50 text-amber-700">+{ch.points} pts</span>
                </div>
                <p className="text-xs text-charcoal-600">{ch.description}</p>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-bold text-charcoal-500">
                    <span>Progress</span>
                    <span>{ch.progress}/{ch.target}</span>
                  </div>
                  <div className="h-2 rounded-full bg-charcoal-100 overflow-hidden">
                    <div className="h-full bg-swiggy-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <div className="flex justify-end">
                  {ch.claimed ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> Claimed
                    </span>
                  ) : (
                    <button disabled={!done} onClick={() => claimChallenge(ch.id)} className="btn-primary text-xs py-1.5 px-3">
                      {done ? 'Claim Points' : 'In Progress'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Redeemable Offers Vault */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
            <Gift className="h-4 w-4 text-emerald-600" /> Demo Rewards Vault
          </h3>
          <DemoBadge label="Not Official Swiggy Coupons" />
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {offers.map((off) => (
            <div key={off.id} className="card p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase text-indigo-600">{off.partner}</p>
                <h4 className="text-sm font-extrabold text-charcoal-900 mt-1">{off.title}</h4>
                <p className="text-xs text-charcoal-500 mt-1">{off.description}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-charcoal-100">
                <span className="text-xs font-extrabold text-charcoal-900">{off.pointsCost} pts</span>
                {off.redeemed ? (
                  <code className="text-xs font-mono font-bold bg-emerald-50 text-emerald-700 px-2 py-1 rounded-lg border border-emerald-200">
                    {off.code}
                  </code>
                ) : (
                  <button onClick={() => redeemOffer(off.id)} className="btn-dark text-xs py-1.5 px-3">
                    Redeem
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
