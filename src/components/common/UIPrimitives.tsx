import React from 'react';
import { DietaryType, OrderStatus } from '../../types';
import { CheckCircle2, Info, AlertTriangle, X, Sparkles } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export const DietBadge: React.FC<{ type: DietaryType; showLabel?: boolean }> = ({ type, showLabel = false }) => {
  const isVeg = type === 'veg' || type === 'vegan';
  const label = type === 'vegan' ? 'Vegan' : type === 'veg' ? 'Veg' : type === 'egg' ? 'Egg' : 'Non-Veg';
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={isVeg ? 'diet-veg' : 'diet-nonveg'} title={label} />
      {showLabel && (
        <span
          className={`text-[11px] font-semibold ${
            type === 'vegan' ? 'text-emerald-700' : isVeg ? 'text-emerald-600' : 'text-rose-600'
          }`}
        >
          {label}
        </span>
      )}
    </span>
  );
};

export const DemoBadge: React.FC<{ label?: string; className?: string }> = ({
  label = 'Demo Data',
  className = '',
}) => (
  <span
    className={`pill-badge bg-indigo-50 text-indigo-700 border border-indigo-200/70 ${className}`}
    title="Clearly labelled demonstration data — no live Swiggy backend call"
  >
    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse-soft" />
    {label}
  </span>
);

export const StatusPill: React.FC<{ status: OrderStatus }> = ({ status }) => {
  const map: Record<OrderStatus, { label: string; style: string }> = {
    OPEN: { label: 'Open for Squad', style: 'bg-sky-50 text-sky-700 border-sky-200' },
    PLACED: { label: 'Order Placed', style: 'bg-swiggy-50 text-swiggy-700 border-swiggy-200' },
    ACCEPTED: { label: 'Accepted', style: 'bg-amber-50 text-amber-700 border-amber-200' },
    PREPARING: { label: 'Preparing', style: 'bg-orange-50 text-orange-700 border-orange-200' },
    PACKED: { label: 'Packed • Ready', style: 'bg-violet-50 text-violet-700 border-violet-200' },
    AT_HUB: { label: 'At Pickup Hub', style: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    DELIVERED: { label: 'Completed', style: 'bg-charcoal-100 text-charcoal-700 border-charcoal-200' },
  };
  const cfg = map[status];
  return <span className={`pill-badge border ${cfg.style}`}>{cfg.label}</span>;
};

export const KpiCard: React.FC<{
  label: string;
  value: string;
  subtext?: string;
  trend?: string;
  icon: React.ReactNode;
  accent?: 'orange' | 'emerald' | 'indigo' | 'rose' | 'charcoal';
}> = ({ label, value, subtext, trend, icon, accent = 'orange' }) => {
  const iconStyles = {
    orange: 'bg-swiggy-50 text-swiggy-600 border-swiggy-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    rose: 'bg-rose-50 text-rose-600 border-rose-100',
    charcoal: 'bg-charcoal-100 text-charcoal-700 border-charcoal-200',
  };
  return (
    <div className="card p-4 sm:p-5 flex flex-col justify-between gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-400">{label}</p>
          <p className="mt-1.5 text-2xl sm:text-[26px] font-extrabold tracking-tight text-charcoal-900">{value}</p>
        </div>
        <div className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 ${iconStyles[accent]}`}>
          {icon}
        </div>
      </div>
      {(subtext || trend) && (
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-charcoal-500">{subtext}</span>
          {trend && <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{trend}</span>}
        </div>
      )}
    </div>
  );
};

export const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  badge?: string;
  action?: React.ReactNode;
}> = ({ title, subtitle, badge, action }) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
    <div>
      <div className="flex items-center gap-2.5 flex-wrap">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-charcoal-900">{title}</h2>
        {badge && <DemoBadge label={badge} />}
      </div>
      {subtitle && <p className="mt-1 text-sm text-charcoal-500 max-w-2xl">{subtitle}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <div className="card p-10 text-center flex flex-col items-center justify-center gap-3">
    <div className="h-12 w-12 rounded-2xl bg-swiggy-50 text-swiggy-500 flex items-center justify-center">
      <Sparkles className="h-6 w-6" />
    </div>
    <h3 className="text-base font-bold text-charcoal-900">{title}</h3>
    <p className="text-sm text-charcoal-500 max-w-sm">{description}</p>
    {action && <div className="mt-1">{action}</div>}
  </div>
);

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-4 right-4 z-[90] flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)]">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="glass-surface border border-charcoal-200/80 shadow-glass rounded-2xl p-3.5 flex items-start gap-3 animate-slide-up"
        >
          {t.tone === 'success' && <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />}
          {t.tone === 'info' && <Info className="h-5 w-5 text-swiggy-500 shrink-0 mt-0.5" />}
          {t.tone === 'warning' && <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-charcoal-900">{t.title}</p>
            {t.description && <p className="text-xs text-charcoal-500 mt-0.5">{t.description}</p>}
          </div>
          <button
            onClick={() => dismissToast(t.id)}
            className="text-charcoal-400 hover:text-charcoal-700 p-0.5"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
