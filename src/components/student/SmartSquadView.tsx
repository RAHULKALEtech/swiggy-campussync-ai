import React, { useMemo, useState } from 'react';
import {
  Users,
  Plus,
  Share2,
  Trash2,
  Copy,
  CheckCircle2,
  QrCode,
  Clock,
  MapPin,
  History,
  UserPlus,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useApp } from '../../store/AppContext';
import { DietBadge, EmptyState, SectionHeader, StatusPill } from '../common/UIPrimitives';
import { OrderStatus } from '../../types';

const STATUS_SEQUENCE: OrderStatus[] = ['OPEN', 'PLACED', 'ACCEPTED', 'PREPARING', 'PACKED', 'AT_HUB', 'DELIVERED'];

export const SmartSquadView: React.FC = () => {
  const {
    squads,
    activeSquad,
    setActiveSquadId,
    createSquad,
    joinSquadByCode,
    students,
    currentStudent,
    selectedCampus,
    menuItems,
    restaurants,
    addItemToSquad,
    removeItemFromSquad,
    checkoutSquad,
    updateSquadHub,
    ordersHistory,
    pushToast,
  } = useApp();

  const [joinCode, setJoinCode] = useState('');
  const [joinError, setJoinError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newHubId, setNewHubId] = useState(selectedCampus.pickupHubs[0]?.id ?? 'hub-cse');
  const [newWindow, setNewWindow] = useState('1:00 PM – 1:25 PM');
  const [newDeadline, setNewDeadline] = useState(15);
  const [selectedMemberId, setSelectedMemberId] = useState(currentStudent.id);
  const [checkingOut, setCheckingOut] = useState(false);
  const [foodFilter, setFoodFilter] = useState<'all' | 'veg' | 'under100'>('all');

  const restMap = useMemo(() => new Map(restaurants.map((r) => [r.id, r])), [restaurants]);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = joinSquadByCode(joinCode, currentStudent.id);
    if (!res.ok) {
      setJoinError(res.message);
    } else {
      setJoinError('');
      setJoinCode('');
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    createSquad({
      name: newName,
      pickupHubId: newHubId,
      pickupWindow: newWindow,
      deadlineMinutes: newDeadline,
    });
    setNewName('');
    setShowCreateForm(false);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    pushToast(`Copied code ${code}`, 'Share with friends to join this CampusSync squad', 'info');
  };

  const filteredMenu = menuItems.filter((m) => {
    if (foodFilter === 'veg') return m.dietary === 'veg' || m.dietary === 'vegan';
    if (foodFilter === 'under100') return m.price <= 100;
    return true;
  });

  const subtotal = activeSquad?.items.reduce((s, i) => s + i.price * i.quantity, 0) ?? 0;
  const discount = Math.round(subtotal * ((activeSquad?.groupDiscountPercent ?? 12) / 100));
  const finalTotal = subtotal - discount;
  const feeSaved = (activeSquad?.deliveryFeeNormal ?? 40) * Math.max(1, (activeSquad?.memberIds.length ?? 1) - 1);

  const memberBreakdown = useMemo(() => {
    if (!activeSquad) return [];
    const map = new Map<string, { name: string; raw: number; itemsCount: number }>();
    activeSquad.items.forEach((it) => {
      const prev = map.get(it.memberId) ?? { name: it.memberName, raw: 0, itemsCount: 0 };
      prev.raw += it.price * it.quantity;
      prev.itemsCount += it.quantity;
      map.set(it.memberId, prev);
    });
    return Array.from(map.entries()).map(([id, info]) => {
      const shareDiscount = Math.round(info.raw * (activeSquad.groupDiscountPercent / 100));
      return { id, ...info, payable: info.raw - shareDiscount, shareDiscount };
    });
  }, [activeSquad]);

  const progressIdx = activeSquad ? STATUS_SEQUENCE.indexOf(activeSquad.status) : 0;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Smart Squad Ordering"
        subtitle="Create a group with a 5-digit code, manage individual carts, auto-split payments, and waive solo delivery fees."
        badge="Demo Persistence"
        action={
          <button onClick={() => setShowCreateForm((v) => !v)} className="btn-primary text-xs">
            <Plus className="h-4 w-4" /> Create New Squad
          </button>
        }
      />

      {/* Join & Create Controls */}
      <div className="grid lg:grid-cols-12 gap-4">
        <form onSubmit={handleJoin} className="lg:col-span-5 card p-4 flex flex-col justify-between gap-2">
          <label className="text-xs font-extrabold uppercase tracking-wider text-charcoal-400">
            Join Squad via 5-Digit Code
          </label>
          <div className="flex gap-2">
            <input
              value={joinCode}
              onChange={(e) => {
                setJoinCode(e.target.value.replace(/\D/g, '').slice(0, 5));
                setJoinError('');
              }}
              placeholder="e.g. 48291"
              className="input-field font-mono tracking-[0.2em] font-bold"
            />
            <button type="submit" className="btn-dark shrink-0 text-xs">
              <UserPlus className="h-4 w-4" /> Join
            </button>
          </div>
          {joinError && <p className="text-xs font-semibold text-rose-600">{joinError}</p>}
          <p className="text-[11px] text-charcoal-400">Active demo codes: 48291, 73105, 90412</p>
        </form>

        <div className="lg:col-span-7 card p-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-charcoal-400 mb-2">
            Switch Active Squad ({squads.length})
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {squads.map((sq) => (
              <button
                key={sq.id}
                onClick={() => setActiveSquadId(sq.id)}
                className={`rounded-xl border px-3.5 py-2.5 text-left shrink-0 transition min-w-[190px] ${
                  activeSquad?.id === sq.id
                    ? 'border-swiggy-500 bg-swiggy-50/70 shadow-sm'
                    : 'border-charcoal-100 bg-charcoal-50/60 hover:border-charcoal-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-extrabold text-swiggy-600">#{sq.code}</span>
                  <StatusPill status={sq.status} />
                </div>
                <p className="text-xs font-bold text-charcoal-900 mt-1 truncate">{sq.name}</p>
                <p className="text-[10px] text-charcoal-500">{sq.memberIds.length} members • {sq.items.length} items</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Create Form Modal Inline */}
      {showCreateForm && (
        <form onSubmit={handleCreate} className="card p-5 border-swiggy-200 bg-swiggy-50/30 space-y-4 animate-slide-up">
          <h3 className="text-sm font-extrabold text-charcoal-900">Launch a New Food Squad</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="text-[11px] font-bold text-charcoal-600 mb-1 block">Squad Name</label>
              <input
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Hostel Wing Dinner"
                className="input-field"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-charcoal-600 mb-1 block">Pickup Hub</label>
              <select value={newHubId} onChange={(e) => setNewHubId(e.target.value)} className="input-field">
                {selectedCampus.pickupHubs.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-charcoal-600 mb-1 block">Break Window</label>
              <input value={newWindow} onChange={(e) => setNewWindow(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="text-[11px] font-bold text-charcoal-600 mb-1 block">Order Cutoff (min)</label>
              <input
                type="number"
                min={5}
                max={60}
                value={newDeadline}
                onChange={(e) => setNewDeadline(Number(e.target.value))}
                className="input-field"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowCreateForm(false)} className="btn-secondary text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Generate 5-Digit Code &amp; Start
            </button>
          </div>
        </form>
      )}

      {!activeSquad ? (
        <EmptyState
          title="No squad selected"
          description="Create a new food squad or enter a 5-digit invitation code to collaborate on an order."
        />
      ) : (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left: Squad Details & Catalog Picker */}
          <div className="lg:col-span-7 space-y-5">
            {/* Active Squad Header Card */}
            <div className="card p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-extrabold text-charcoal-900">{activeSquad.name}</h3>
                    <StatusPill status={activeSquad.status} />
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-charcoal-500">
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {activeSquad.deadlineLabel}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {activeSquad.pickupWindow}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyCode(activeSquad.code)}
                    className="rounded-xl bg-charcoal-900 text-white px-3.5 py-2 flex items-center gap-2 font-mono text-sm font-extrabold tracking-widest hover:bg-charcoal-800"
                  >
                    {activeSquad.code}
                    <Copy className="h-3.5 w-3.5 text-swiggy-400" />
                  </button>
                  <button
                    onClick={() =>
                      pushToast('Invite link copied (demo)', `campussync.demo/join/${activeSquad.code}`, 'info')
                    }
                    className="btn-secondary p-2.5"
                    title="Share invitation"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Group Progress Indicator */}
              <div className="pt-2">
                <div className="flex items-center justify-between gap-1">
                  {STATUS_SEQUENCE.slice(0, 6).map((st, idx) => (
                    <div key={st} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className={`h-2 w-full rounded-full transition-all ${
                          idx <= progressIdx ? 'bg-swiggy-500' : 'bg-charcoal-100'
                        }`}
                      />
                      <span className={`text-[9px] font-bold uppercase ${idx <= progressIdx ? 'text-swiggy-600' : 'text-charcoal-400'}`}>
                        {st.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Members */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-charcoal-100">
                <span className="text-[11px] font-bold text-charcoal-400 uppercase mr-1 flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" /> Members ({activeSquad.memberIds.length})
                </span>
                {activeSquad.memberIds.map((mid) => {
                  const st = students.find((s) => s.id === mid);
                  const active = selectedMemberId === mid;
                  return (
                    <button
                      key={mid}
                      onClick={() => setSelectedMemberId(mid)}
                      className={`inline-flex items-center gap-1.5 rounded-full pl-1 pr-2.5 py-1 text-xs font-semibold border transition ${
                        active
                          ? 'border-swiggy-500 bg-swiggy-50 text-swiggy-800'
                          : 'border-charcoal-200 bg-white text-charcoal-700 hover:border-charcoal-300'
                      }`}
                    >
                      <span
                        className="h-5 w-5 rounded-full text-[9px] font-bold text-white flex items-center justify-center"
                        style={{ backgroundColor: st?.avatarColor ?? '#FC8019' }}
                      >
                        {st?.avatarInitials ?? 'ST'}
                      </span>
                      {st?.name.split(' ')[0] ?? mid}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add Meals Picker */}
            <div className="card p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-extrabold text-charcoal-900">
                    Add Meals for {students.find((s) => s.id === selectedMemberId)?.name ?? 'Member'}
                  </h4>
                  <p className="text-[11px] text-charcoal-500">Click any member badge above to switch whose cart you're adding to</p>
                </div>
                <div className="flex gap-1.5">
                  {(['all', 'veg', 'under100'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFoodFilter(f)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                        foodFilter === f ? 'bg-charcoal-900 text-white' : 'bg-charcoal-100 text-charcoal-600'
                      }`}
                    >
                      {f === 'all' ? 'All' : f === 'veg' ? 'Veg' : '≤ ₹100'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                {filteredMenu.map((item) => {
                  const rest = restMap.get(item.restaurantId);
                  return (
                    <div key={item.id} className="rounded-xl border border-charcoal-100 p-3 flex items-center justify-between gap-2 hover:border-swiggy-200">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-charcoal-900 flex items-center gap-1.5 truncate">
                          <DietBadge type={item.dietary} /> {item.name}
                        </p>
                        <p className="text-[10px] text-charcoal-500 truncate">{rest?.name} • {item.prepTimeMin}m</p>
                        <p className="text-xs font-extrabold text-charcoal-900 mt-0.5">₹{item.price}</p>
                      </div>
                      <button
                        onClick={() => {
                          const member = students.find((s) => s.id === selectedMemberId) ?? currentStudent;
                          addItemToSquad(activeSquad.id, {
                            memberId: member.id,
                            memberName: member.name,
                            itemId: item.id,
                            restaurantId: item.restaurantId,
                            itemName: item.name,
                            price: item.price,
                            quantity: 1,
                            dietary: item.dietary,
                          });
                        }}
                        className="shrink-0 rounded-lg bg-swiggy-50 hover:bg-swiggy-500 text-swiggy-700 hover:text-white p-2 transition"
                        title="Add item"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Shared Cart, Split & Checkout */}
          <div className="lg:col-span-5 space-y-4">
            <div className="card p-5 space-y-4 sticky top-20">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-extrabold text-charcoal-900">Shared Squad Cart</h4>
                <span className="pill-badge bg-emerald-50 text-emerald-700">
                  -{activeSquad.groupDiscountPercent}% Group Off
                </span>
              </div>

              {activeSquad.items.length === 0 ? (
                <p className="text-xs text-charcoal-500 bg-charcoal-50 rounded-xl p-4 text-center">
                  No items added yet. Select meals from the left panel or use AI Food Genie.
                </p>
              ) : (
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {activeSquad.items.map((it) => (
                    <div key={`${it.memberId}-${it.itemId}`} className="flex items-center justify-between gap-2 rounded-xl bg-charcoal-50/70 px-3 py-2 text-xs">
                      <div className="min-w-0">
                        <p className="font-bold text-charcoal-900 truncate flex items-center gap-1.5">
                          <DietBadge type={it.dietary} /> {it.itemName} ×{it.quantity}
                        </p>
                        <p className="text-[10px] text-charcoal-500">{it.memberName}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-extrabold text-charcoal-900">₹{it.price * it.quantity}</span>
                        <button
                          onClick={() => removeItemFromSquad(activeSquad.id, it.memberId, it.itemId)}
                          className="text-charcoal-400 hover:text-rose-600 p-0.5"
                          title="Remove"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Individual Split Calculator */}
              {memberBreakdown.length > 0 && (
                <div className="pt-3 border-t border-charcoal-100 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal-400">
                    Individual Contribution Split
                  </p>
                  {memberBreakdown.map((m) => (
                    <div key={m.id} className="flex items-center justify-between text-xs">
                      <span className="text-charcoal-700 font-semibold">
                        {m.name} <span className="text-charcoal-400">({m.itemsCount})</span>
                      </span>
                      <span className="font-extrabold text-charcoal-900">
                        ₹{m.payable}{' '}
                        <span className="text-[10px] font-semibold text-emerald-600">(-₹{m.shareDiscount})</span>
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Pickup Hub Picker */}
              <div className="pt-3 border-t border-charcoal-100">
                <label className="text-[11px] font-bold uppercase tracking-wider text-charcoal-400 mb-1.5 block">
                  Pickup Hub
                </label>
                <select
                  value={activeSquad.pickupHubId}
                  onChange={(e) => updateSquadHub(activeSquad.id, e.target.value)}
                  className="input-field py-2 text-xs font-semibold"
                >
                  {selectedCampus.pickupHubs.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name} — {h.landmark}
                    </option>
                  ))}
                </select>
              </div>

              {/* Totals */}
              <div className="rounded-xl bg-charcoal-900 text-white p-4 space-y-1.5 text-xs">
                <div className="flex justify-between text-charcoal-300">
                  <span>Items Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-emerald-400">
                  <span>Squad Discount ({activeSquad.groupDiscountPercent}%)</span>
                  <span>-₹{discount}</span>
                </div>
                <div className="flex justify-between text-emerald-400">
                  <span>Delivery Fee (pooled)</span>
                  <span>₹0 (saved ₹{feeSaved})</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold pt-2 border-t border-white/10">
                  <span>Final Group Total</span>
                  <span className="text-swiggy-400">₹{finalTotal}</span>
                </div>
              </div>

              <button
                disabled={activeSquad.items.length === 0 || checkingOut || activeSquad.status !== 'OPEN'}
                onClick={async () => {
                  setCheckingOut(true);
                  await checkoutSquad(activeSquad.id);
                  setCheckingOut(false);
                }}
                className="btn-primary w-full py-3"
              >
                {activeSquad.status === 'OPEN'
                  ? checkingOut
                    ? 'Simulating Squad Checkout...'
                    : `Place Simulated Squad Order • ₹${finalTotal}`
                  : `Order Dispatched (${activeSquad.status})`}
              </button>

              {/* QR Preview if dispatched */}
              {(activeSquad.status === 'PLACED' || activeSquad.status === 'PACKED' || activeSquad.status === 'AT_HUB' || activeSquad.status === 'PREPARING') && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 flex items-center gap-4">
                  <div className="bg-white p-2 rounded-xl border border-emerald-100 shrink-0">
                    <QRCodeSVG
                      value={activeSquad.qrPayload ?? `CAMPUSSYNC:${activeSquad.code}:DEMO`}
                      size={78}
                      fgColor="#1A1C26"
                    />
                  </div>
                  <div className="text-xs">
                    <p className="font-extrabold text-emerald-900 flex items-center gap-1">
                      <QrCode className="h-3.5 w-3.5" /> Hub Pickup QR Ready
                    </p>
                    <p className="text-emerald-800/80 mt-0.5">
                      Verify code <strong>#{activeSquad.code}</strong> at the selected campus rack. Prototype simulation only.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Order History */}
      <section className="card p-5 space-y-3">
        <h3 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
          <History className="h-4 w-4 text-swiggy-500" /> Squad &amp; Solo Order History (Demo)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-charcoal-100 text-charcoal-400 uppercase text-[10px]">
                <th className="py-2 pr-3">Order ID</th>
                <th className="py-2 pr-3">Squad / Partner</th>
                <th className="py-2 pr-3">Hub</th>
                <th className="py-2 pr-3">Members</th>
                <th className="py-2 pr-3">Total</th>
                <th className="py-2 pr-3">Saved</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-50">
              {ordersHistory.map((ord) => (
                <tr key={ord.id} className="hover:bg-charcoal-50/60">
                  <td className="py-2.5 pr-3 font-mono font-bold text-charcoal-800">{ord.id}</td>
                  <td className="py-2.5 pr-3">
                    <p className="font-bold text-charcoal-900">{ord.squadName ?? ord.restaurantName}</p>
                    <p className="text-[10px] text-charcoal-500">{ord.date}</p>
                  </td>
                  <td className="py-2.5 pr-3 text-charcoal-600">{ord.pickupHubName}</td>
                  <td className="py-2.5 pr-3 text-charcoal-600">{ord.memberCount}</td>
                  <td className="py-2.5 pr-3 font-extrabold text-charcoal-900">₹{ord.totalAmount}</td>
                  <td className="py-2.5 pr-3 font-bold text-emerald-600">₹{ord.savedAmount}</td>
                  <td className="py-2.5">
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {ord.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
