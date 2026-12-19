import React, { useState } from 'react';
import { Clock, MapPin, QrCode, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useApp } from '../../store/AppContext';
import { DEMO_BREAK_WINDOWS } from '../../data/demoData';
import { SectionHeader } from '../common/UIPrimitives';

export const BreakTimeAndHubView: React.FC = () => {
  const {
    selectedCampus,
    selectedBreakWindowId,
    setSelectedBreakWindowId,
    selectedPickupHubId,
    setSelectedPickupHubId,
    restaurants,
    activeSquad,
    pushToast,
  } = useApp();

  const [verifyInput, setVerifyInput] = useState(activeSquad?.code ?? '90412');
  const [verifiedMsg, setVerifiedMsg] = useState<string | null>(null);

  const selectedHub =
    selectedCampus.pickupHubs.find((h) => h.id === selectedPickupHubId) ?? selectedCampus.pickupHubs[0];
  const selectedWindow =
    DEMO_BREAK_WINDOWS.find((w) => w.id === selectedBreakWindowId) ?? DEMO_BREAK_WINDOWS[0];

  const qrValue = `CAMPUSSYNC:${activeSquad?.code ?? '90412'}:${selectedHub.id.toUpperCase()}:DEMO`;

  const handleVerifyQr = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyInput.trim()) return;
    setVerifiedMsg(`Verified demo pickup token for Squad #${verifyInput.trim()} at ${selectedHub.name}!`);
    pushToast('QR Verification Simulated', `Batch rack unlocked at ${selectedHub.name}`, 'success');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Break-Time Scheduler & Smart Pickup Hub"
        subtitle="Synchronize food preparation with class breaks and pick up via QR-verified campus drop zones — no unverified delivery promises."
        badge="Simulated Fulfillment"
      />

      {/* Class Break Windows */}
      <section className="space-y-3">
        <h3 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
          <Clock className="h-4 w-4 text-swiggy-500" /> Choose Your Class Break Window
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {DEMO_BREAK_WINDOWS.map((win) => {
            const active = selectedWindow.id === win.id;
            return (
              <button
                key={win.id}
                onClick={() => setSelectedBreakWindowId(win.id)}
                className={`text-left rounded-2xl border p-4 transition space-y-2 ${
                  active
                    ? 'border-swiggy-500 bg-swiggy-50/60 shadow-card'
                    : 'border-charcoal-100 bg-white hover:border-charcoal-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`pill-badge text-[10px] ${
                      win.slotStatus === 'AVAILABLE'
                        ? 'bg-emerald-50 text-emerald-700'
                        : win.slotStatus === 'FILLING_FAST'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {win.slotStatus.replace('_', ' ')}
                  </span>
                  <span className="text-[11px] font-bold text-charcoal-500">Cutoff {win.cutoffInMin}m</span>
                </div>
                <div>
                  <p className="text-sm font-extrabold text-charcoal-900">{win.label}</p>
                  <p className="text-xs font-semibold text-swiggy-600">{win.startTime} – {win.endTime}</p>
                </div>
                <p className="text-[11px] text-charcoal-600 leading-snug">{win.deliveryNote}</p>
                <div className="flex items-center gap-1 text-[10px] font-bold pt-1">
                  {win.fulfillmentVerified ? (
                    <span className="text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> Demo prep matrix supports window
                    </span>
                  ) : (
                    <span className="text-amber-700 flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" /> High load — break arrival not guaranteed
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Supported Restaurants strip */}
        <div className="card p-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-charcoal-500 mr-1">Eligible partners for {selectedWindow.label}:</span>
          {selectedWindow.supportedRestaurants.map((rid) => {
            const rest = restaurants.find((r) => r.id === rid);
            return (
              <span key={rid} className="pill-badge bg-charcoal-100 text-charcoal-800">
                {rest?.emoji} {rest?.name} (~{rest?.avgPrepMin}m prep)
              </span>
            );
          })}
        </div>
      </section>

      {/* Interactive Campus Pickup Map + QR Panel */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Stylized Interactive Campus Map */}
        <section className="lg:col-span-7 card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-swiggy-500" /> Interactive Campus Pickup Hubs
              </h3>
              <p className="text-xs text-charcoal-500">Select a designated zone for consolidated rider drop-off</p>
            </div>
          </div>

          {/* Schematic Map Canvas */}
          <div className="relative h-72 rounded-2xl bg-gradient-to-br from-emerald-50 via-charcoal-50 to-swiggy-50 border border-charcoal-200 overflow-hidden">
            {/* Subtle Grid & Roads */}
            <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,78 Q45,65 100,82" stroke="#B5BCCA" strokeWidth="2.5" fill="none" strokeDasharray="3 2" />
              <path d="M18,100 L42,50 L75,48" stroke="#B5BCCA" strokeWidth="2" fill="none" />
              <path d="M42,50 L54,28" stroke="#B5BCCA" strokeWidth="1.6" fill="none" />
              <rect x="44" y="20" width="16" height="12" rx="2" fill="#D8DCE5" />
              <rect x="66" y="40" width="16" height="14" rx="2" fill="#D8DCE5" />
              <rect x="28" y="46" width="16" height="12" rx="2" fill="#D8DCE5" />
              <rect x="70" y="72" width="22" height="14" rx="2" fill="#D8DCE5" />
            </svg>

            <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-white/80 px-2.5 py-1 rounded-full text-charcoal-600 border border-charcoal-200">
              {selectedCampus.shortName} Schematic (Demo)
            </span>

            {selectedCampus.pickupHubs.map((hub) => {
              const isSelected = hub.id === selectedHub.id;
              return (
                <button
                  key={hub.id}
                  onClick={() => setSelectedPickupHubId(hub.id)}
                  style={{ left: `${hub.coordinates.x}%`, top: `${hub.coordinates.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 group transition-transform ${
                    isSelected ? 'scale-110 z-10' : 'hover:scale-105'
                  }`}
                >
                  <div
                    className={`h-9 w-9 rounded-full flex items-center justify-center shadow-lg border-2 border-white ${
                      isSelected ? 'bg-swiggy-500 text-white' : 'bg-charcoal-900 text-white'
                    }`}
                  >
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold whitespace-nowrap shadow-sm border ${
                      isSelected
                        ? 'bg-swiggy-500 text-white border-swiggy-600'
                        : 'bg-white text-charcoal-800 border-charcoal-200'
                    }`}
                  >
                    {hub.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Hub Selector Pills */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {selectedCampus.pickupHubs.map((hub) => (
              <button
                key={hub.id}
                onClick={() => setSelectedPickupHubId(hub.id)}
                className={`rounded-xl border p-2.5 text-left transition ${
                  hub.id === selectedHub.id
                    ? 'border-swiggy-500 bg-swiggy-50/70'
                    : 'border-charcoal-100 bg-charcoal-50/50 hover:border-charcoal-300'
                }`}
              >
                <p className="text-xs font-extrabold text-charcoal-900">{hub.name}</p>
                <p className="text-[10px] text-charcoal-500">
                  {hub.activeOrders}/{hub.capacity} racks • {hub.walkTimeMin}m walk
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* QR Code & Verification Simulator */}
        <section className="lg:col-span-5 card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
              <QrCode className="h-4 w-4 text-swiggy-500" /> Hub Pickup QR Pass
            </h3>
            <span className="pill-badge bg-emerald-50 text-emerald-700">Ready (Demo)</span>
          </div>

          <div className="rounded-2xl bg-charcoal-50 border border-charcoal-200 p-5 flex flex-col items-center text-center gap-3">
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-charcoal-100">
              <QRCodeSVG value={qrValue} size={156} level="M" fgColor="#1A1C26" />
            </div>
            <div>
              <p className="font-mono text-sm font-extrabold text-charcoal-900">
                SQUAD #{activeSquad?.code ?? '90412'} • {selectedHub.name.toUpperCase()}
              </p>
              <p className="text-xs text-charcoal-500 mt-0.5">{selectedHub.landmark}</p>
            </div>
          </div>

          <div className="rounded-xl bg-swiggy-50/70 border border-swiggy-100 p-3 text-xs text-charcoal-700">
            <p className="font-bold text-swiggy-800">Pickup Instructions:</p>
            <p className="mt-0.5">{selectedHub.instructions}</p>
          </div>

          {/* QR Verification Simulator */}
          <form onSubmit={handleVerifyQr} className="pt-3 border-t border-charcoal-100 space-y-2">
            <label className="text-[11px] font-bold uppercase tracking-wider text-charcoal-400">
              Simulate Hub Scanner Verification
            </label>
            <div className="flex gap-2">
              <input
                value={verifyInput}
                onChange={(e) => setVerifyInput(e.target.value)}
                placeholder="Squad code"
                className="input-field py-2 font-mono font-bold text-xs"
              />
              <button type="submit" className="btn-dark text-xs shrink-0 py-2">
                <ShieldCheck className="h-3.5 w-3.5" /> Verify QR
              </button>
            </div>
            {verifiedMsg && (
              <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0" /> {verifiedMsg}
              </p>
            )}
          </form>
        </section>
      </div>
    </div>
  );
};
