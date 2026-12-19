import React, { useState } from 'react';
import {
  X,
  Play,
  Users,
  Sparkles,
  Calculator,
  MapPin,
  Store,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useApp } from '../../store/AppContext';
import { OrderStatus } from '../../types';

const CHALLENGE_PICKS = [
  { memberId: 'stu-aarav', itemId: 'item-1', label: 'Aarav • ₹100 Veg', note: 'Rajma Chawal Power Bowl (₹95)' },
  { memberId: 'stu-priya', itemId: 'item-3', label: 'Priya • ₹80 Budget Veg', note: 'Chole Kulche Value Box (₹79)' },
  { memberId: 'stu-ananya', itemId: 'item-17', label: 'Ananya • ₹150 Vegan', note: 'Quinoa Chickpea Harvest Bowl (₹145)' },
  { memberId: 'stu-rohan', itemId: 'item-13', label: 'Rohan • ₹200 Non-Veg', note: 'Hyderabadi Chicken Dum Biryani (₹169)' },
  { memberId: 'stu-kabir', itemId: 'item-9', label: 'Kabir • ₹120 On-the-Go', note: 'Crispy Paneer Tikka Kathi Roll (₹99)' },
];

const STEPS = [
  'Create Group',
  '4 Friends Join',
  'Select Meals',
  'AI Combo Check',
  'Split Calc',
  'Pickup Hub',
  'Send to Partner',
  'Kitchen Status',
  'QR Tracking',
  'Admin Analytics',
];

export const ChallengeModal: React.FC = () => {
  const {
    challengeModalOpen,
    setChallengeModalOpen,
    launchChallengeDemoSquad,
    squads,
    joinSquadByCode,
    students,
    menuItems,
    addItemToSquad,
    updateSquadHub,
    checkoutSquad,
    updateSquadStatus,
    selectedCampus,
    setRole,
    setAdminTab,
    setRestaurantTab,
    setStudentTab,
  } = useApp();

  const [step, setStep] = useState(0);
  const [challengeSquadId, setChallengeSquadId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!challengeModalOpen) return null;

  const squad =
    squads.find((s) => s.id === challengeSquadId) ?? squads.find((s) => s.isChallengeDemo);

  const rawTotal = squad?.items.reduce((s, i) => s + i.price * i.quantity, 0) ?? 0;
  const discount = Math.round(rawTotal * ((squad?.groupDiscountPercent ?? 15) / 100));
  const finalTotal = rawTotal - discount;
  const totalSaved = discount + (squad?.deliveryFeeNormal ?? 40) * 4;

  const runAction = async () => {
    setBusy(true);
    try {
      if (step === 0) {
        const created = launchChallengeDemoSquad();
        setChallengeSquadId(created.id);
        setStep(1);
      } else if (step === 1 && squad) {
        ['stu-priya', 'stu-ananya', 'stu-rohan', 'stu-kabir'].forEach((id) =>
          joinSquadByCode(squad.code, id),
        );
        setStep(2);
      } else if (step === 2 && squad) {
        CHALLENGE_PICKS.forEach((pick) => {
          const item = menuItems.find((m) => m.id === pick.itemId);
          const stu = students.find((s) => s.id === pick.memberId);
          if (item && stu && !squad.items.some((i) => i.memberId === stu.id && i.itemId === item.id)) {
            addItemToSquad(squad.id, {
              memberId: stu.id,
              memberName: stu.name,
              itemId: item.id,
              restaurantId: item.restaurantId,
              itemName: item.name,
              price: item.price,
              quantity: 1,
              dietary: item.dietary,
            });
          }
        });
        setStep(3);
      } else if (step === 3) {
        setStep(4);
      } else if (step === 4) {
        setStep(5);
      } else if (step === 5 && squad) {
        updateSquadHub(squad.id, 'hub-cse');
        setStep(6);
      } else if (step === 6 && squad) {
        if (squad.status === 'OPEN') {
          await checkoutSquad(squad.id);
        }
        setStep(7);
      } else if (step === 7 && squad) {
        const nextStatus: OrderStatus =
          squad.status === 'PLACED' || squad.status === 'ACCEPTED'
            ? 'PREPARING'
            : squad.status === 'PREPARING'
            ? 'AT_HUB'
            : 'AT_HUB';
        updateSquadStatus(squad.id, nextStatus);
        setStep(8);
      } else if (step === 8) {
        setStep(9);
      } else if (step === 9) {
        setChallengeModalOpen(false);
        setRole('ADMIN');
        setAdminTab('overview');
      }
    } finally {
      setBusy(false);
    }
  };

  const resetChallenge = () => {
    setStep(0);
  };

  const jumpToView = (targetRole: 'STUDENT' | 'RESTAURANT' | 'ADMIN') => {
    setChallengeModalOpen(false);
    setRole(targetRole);
    if (targetRole === 'STUDENT') setStudentTab('squad');
    if (targetRole === 'RESTAURANT') setRestaurantTab('orders');
    if (targetRole === 'ADMIN') setAdminTab('overview');
  };

  const hub = selectedCampus.pickupHubs.find((h) => h.id === (squad?.pickupHubId ?? 'hub-cse'));

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6">
      <div className="fixed inset-0 bg-charcoal-950/70 backdrop-blur-sm" onClick={() => setChallengeModalOpen(false)} />
      <div className="relative z-10 w-full max-w-3xl max-h-[92vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-slide-up">
        {/* Header */}
        <div className="gradient-obsidian px-5 sm:px-7 py-5 text-white flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-swiggy-500/20 border border-swiggy-400/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-swiggy-300">
              <Play className="h-3 w-3 fill-current" /> 90-Second Interactive Pitch Demo
            </div>
            <h2 className="mt-2 text-lg sm:text-2xl font-extrabold tracking-tight">
              The 30-Minute Campus Food Challenge
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-300 mt-0.5">
              5 students • 5 budgets • 4 dietary needs → 1 synchronized CampusSync batch order
            </p>
          </div>
          <button
            onClick={() => setChallengeModalOpen(false)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Stepper Bar */}
        <div className="px-5 sm:px-7 py-3 bg-charcoal-50 border-b border-charcoal-100 overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            {STEPS.map((label, idx) => (
              <button
                key={label}
                onClick={() => idx <= step && setStep(idx)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                  idx === step
                    ? 'bg-swiggy-500 text-white shadow-sm'
                    : idx < step
                    ? 'bg-emerald-100 text-emerald-700 cursor-pointer'
                    : 'bg-charcoal-100 text-charcoal-400'
                }`}
              >
                <span>{idx + 1}</span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-5">
          {step === 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-extrabold text-charcoal-900">Step 1: Host creates a Smart Squad</h3>
              <p className="text-sm text-charcoal-600">
                Aarav (CSE 3rd Year, ₹100 veg budget) only has a 30-minute break before AI Lab. Instead of 5 students paying
                5 separate ₹40 delivery fees, he opens a synchronized CampusSync Squad.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {CHALLENGE_PICKS.map((p) => (
                  <div key={p.memberId} className="rounded-xl border border-charcoal-100 bg-charcoal-50/60 p-3">
                    <p className="text-xs font-extrabold text-charcoal-900">{p.label}</p>
                    <p className="text-xs text-charcoal-500 mt-0.5">Target: {p.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 1 && squad && (
            <div className="space-y-4">
              <div className="rounded-2xl gradient-swiggy p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/80">Unique 5-Digit Squad Code</p>
                  <p className="text-4xl font-extrabold tracking-[0.22em] mt-1">{squad.code}</p>
                </div>
                <div className="text-xs bg-white/20 rounded-xl px-3 py-2 font-semibold">
                  Host: Aarav Mehta • Window: {squad.pickupWindow}
                </div>
              </div>
              <p className="text-sm text-charcoal-600">
                Click below to simulate Priya, Ananya, Rohan, and Kabir entering code <strong>{squad.code}</strong> to join the squad.
              </p>
            </div>
          )}

          {step === 2 && squad && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs font-bold">
                <Users className="h-4 w-4" /> All 5 students joined Squad {squad.code}!
              </div>
              <div className="flex flex-wrap gap-2">
                {students.map((st) => (
                  <div key={st.id} className="flex items-center gap-2 bg-charcoal-50 border border-charcoal-100 rounded-full px-3 py-1.5">
                    <span className="h-6 w-6 rounded-full text-white text-[10px] font-bold flex items-center justify-center" style={{ background: st.avatarColor }}>
                      {st.avatarInitials}
                    </span>
                    <span className="text-xs font-bold text-charcoal-800">{st.name.split(' ')[0]}</span>
                    <span className="text-[10px] text-charcoal-500 uppercase">₹{st.budget} • {st.dietaryPref}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-charcoal-600">
                Next, let each student auto-select an eligible meal that fits their personal budget &amp; dietary rule.
              </p>
            </div>
          )}

          {step === 3 && squad && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-swiggy-500" />
                <h3 className="text-base font-extrabold text-charcoal-900">AI Food Genie validates 5-member batch</h3>
              </div>
              <div className="rounded-2xl border border-swiggy-200 bg-swiggy-50/60 p-4 text-xs text-charcoal-700 space-y-2">
                <p className="font-bold text-swiggy-800">AI Batch Optimization Verdict (Demo Engine):</p>
                <p>• All 5 selections fit within individual student budgets (max ₹169 vs ₹200 cap).</p>
                <p>• Dietary compliance verified: 2 Veg, 1 Vegan, 1 Non-Veg, 1 Flex.</p>
                <p>• Estimated preparation synced to a single 12-min kitchen release window.</p>
              </div>
            </div>
          )}

          {step === 4 && squad && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-emerald-600" />
                <h3 className="text-base font-extrabold text-charcoal-900">Automatic Individual Split Calculation</h3>
              </div>
              <div className="divide-y divide-charcoal-100 border border-charcoal-100 rounded-2xl overflow-hidden">
                {squad.items.map((item) => {
                  const shareDisc = Math.round(item.price * 0.15);
                  return (
                    <div key={`${item.memberId}-${item.itemId}`} className="px-4 py-2.5 flex items-center justify-between text-xs bg-white">
                      <div>
                        <p className="font-bold text-charcoal-900">{item.memberName}</p>
                        <p className="text-charcoal-500">{item.itemName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-extrabold text-charcoal-900">₹{item.price - shareDisc}</p>
                        <p className="text-[10px] text-emerald-600 line-through decoration-charcoal-300">₹{item.price}</p>
                      </div>
                    </div>
                  );
                })}
                <div className="px-4 py-3 bg-emerald-50 flex items-center justify-between text-sm font-extrabold">
                  <span className="text-emerald-900">Squad Total (Zero Delivery Fee)</span>
                  <span className="text-emerald-700">₹{finalTotal} (Saved ₹{totalSaved}!)</span>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-swiggy-500" />
                <h3 className="text-base font-extrabold text-charcoal-900">Select Campus Pickup Hub</h3>
              </div>
              <div className="rounded-2xl border-2 border-swiggy-500 bg-swiggy-50/50 p-4">
                <p className="font-extrabold text-charcoal-900">CSE Department — Turing Block Atrium</p>
                <p className="text-xs text-charcoal-600 mt-1">2-min walk from AI Lab • Single delivery drop instead of 5 rider trips across campus.</p>
                <span className="mt-2 inline-flex pill-badge bg-emerald-100 text-emerald-700">Recommended for this break</span>
              </div>
            </div>
          )}

          {step === 6 && squad && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Store className="h-5 w-5 text-emerald-600" />
                <h3 className="text-base font-extrabold text-charcoal-900">Dispatch Batch Order to Partner Dashboard</h3>
              </div>
              <p className="text-sm text-charcoal-600">
                Checkout runs through <code className="font-mono text-xs bg-charcoal-100 px-1.5 py-0.5 rounded">swiggyMcpAdapter.simulateSquadCheckout()</code> —
                clearly logged in the Integration Activity Panel as <strong>SIMULATED_DEMO</strong>.
              </p>
            </div>
          )}

          {step === 7 && squad && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-sm font-extrabold text-emerald-900">Restaurant Partner received Squad {squad.code}!</p>
                  <p className="text-xs text-emerald-700">Current status: {squad.status}. Next click simulates kitchen packing &amp; arrival at hub.</p>
                </div>
              </div>
              <button onClick={() => jumpToView('RESTAURANT')} className="btn-secondary text-xs">
                Open Live Restaurant Dashboard →
              </button>
            </div>
          )}

          {step === 8 && squad && (
            <div className="grid sm:grid-cols-2 gap-5 items-center">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <QrCode className="h-5 w-5 text-swiggy-500" />
                  <h3 className="text-base font-extrabold text-charcoal-900">Verified Hub Pickup QR</h3>
                </div>
                <p className="text-sm text-charcoal-600">
                  All 5 students track live readiness. Host Aarav scans this QR at <strong>{hub?.name}</strong> to release the thermal batch bag.
                </p>
                <span className="pill-badge bg-emerald-100 text-emerald-800 border border-emerald-200">Status: {squad.status}</span>
                <div>
                  <button onClick={() => jumpToView('STUDENT')} className="btn-secondary text-xs mt-2">
                    View in Smart Squad Tab →
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-5 rounded-2xl bg-charcoal-50 border border-charcoal-200">
                <QRCodeSVG
                  value={squad.qrPayload ?? `CAMPUSSYNC:${squad.code}:HUB-CSE:DEMO`}
                  size={150}
                  level="M"
                  fgColor="#1A1C26"
                />
                <p className="mt-2 font-mono text-xs font-bold text-charcoal-700">SQUAD #{squad.code}</p>
                <p className="text-[10px] text-charcoal-400">Prototype QR verification</p>
              </div>
            </div>
          )}

          {step === 9 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-charcoal-900" />
                <h3 className="text-base font-extrabold text-charcoal-900">Challenge Complete — Swiggy Impact Snapshot</h3>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-swiggy-50 border border-swiggy-100 p-4">
                  <p className="text-2xl font-extrabold text-swiggy-600">5→1</p>
                  <p className="text-[11px] font-semibold text-charcoal-600 mt-1">Rider trips batched</p>
                </div>
                <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
                  <p className="text-2xl font-extrabold text-emerald-600">₹{totalSaved || 248}</p>
                  <p className="text-[11px] font-semibold text-charcoal-600 mt-1">Student savings</p>
                </div>
                <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-4">
                  <p className="text-2xl font-extrabold text-indigo-600">₹{finalTotal || 499}</p>
                  <p className="text-[11px] font-semibold text-charcoal-600 mt-1">Pooled GMV basket</p>
                </div>
              </div>
              <p className="text-sm text-charcoal-600">
                The transaction is now recorded in Order History &amp; reflected in the Admin Operations Command Center.
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 sm:px-7 py-4 bg-charcoal-50 border-t border-charcoal-100 flex items-center justify-between gap-3">
          <button onClick={resetChallenge} className="btn-secondary text-xs py-2">
            <RotateCcw className="h-3.5 w-3.5" /> Restart
          </button>
          <button onClick={runAction} disabled={busy} className="btn-primary text-xs sm:text-sm py-2.5 px-5">
            {step === 9 ? 'Open Admin Dashboard' : step === 0 ? 'Create Challenge Squad' : `Next Step (${step + 2}/10)`}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
