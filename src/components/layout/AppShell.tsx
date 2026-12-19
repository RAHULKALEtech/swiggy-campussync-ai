import React, { useState } from 'react';
import {
  Sparkles,
  Users,
  Wallet,
  Radar,
  MapPin,
  HeartHandshake,
  UtensilsCrossed,
  CalendarDays,
  Award,
  Home,
  Store,
  BarChart3,
  ClipboardList,
  BrainCircuit,
  CalendarPlus,
  PackageCheck,
  ShieldCheck,
  Flame,
  TrendingUp,
  Menu,
  X,
  Play,
  Activity,
  RotateCcw,
  ChevronDown,
  Presentation,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { UserRole } from '../../types';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string;
}

const ROLE_META: Record<UserRole, { label: string; short: string; color: string; desc: string }> = {
  STUDENT: { label: 'Student', short: 'Student', color: 'bg-swiggy-500 text-white', desc: 'Aarav • CSE 3rd Yr' },
  RESTAURANT: { label: 'Restaurant Partner', short: 'Partner', color: 'bg-emerald-600 text-white', desc: 'Campus Bowl Lab' },
  ORGANIZER: { label: 'Event Organizer', short: 'Events', color: 'bg-indigo-600 text-white', desc: 'ACM / Cultural Council' },
  ADMIN: { label: 'Admin / Swiggy Ops', short: 'Ops Admin', color: 'bg-charcoal-900 text-white', desc: 'Campus Command' },
};

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    role,
    setRole,
    studentTab,
    setStudentTab,
    restaurantTab,
    setRestaurantTab,
    organizerTab,
    setOrganizerTab,
    adminTab,
    setAdminTab,
    campuses,
    selectedCampus,
    setSelectedCampusId,
    currentStudent,
    squads,
    mcpLogs,
    setMcpPanelOpen,
    setChallengeModalOpen,
    resetDemoData,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const studentNav: NavItem[] = [
    { id: 'overview', label: 'Dashboard', icon: <Home className="h-4 w-4" /> },
    { id: 'ai-genie', label: 'AI Food Genie', icon: <Sparkles className="h-4 w-4" />, badge: 'AI' },
    { id: 'squad', label: 'Smart Squad', icon: <Users className="h-4 w-4" />, badge: String(squads.length) },
    { id: 'budget', label: 'Budget Genie', icon: <Wallet className="h-4 w-4" /> },
    { id: 'radar', label: 'Food Radar', icon: <Radar className="h-4 w-4" /> },
    { id: 'pickup', label: 'Break-Time & Hub', icon: <MapPin className="h-4 w-4" /> },
    { id: 'community', label: 'Communities', icon: <HeartHandshake className="h-4 w-4" /> },
    { id: 'dineout', label: 'Dineout Squad', icon: <UtensilsCrossed className="h-4 w-4" /> },
    { id: 'events', label: 'Campus Events', icon: <CalendarDays className="h-4 w-4" /> },
    { id: 'passport', label: 'Food Passport', icon: <Award className="h-4 w-4" /> },
  ];

  const restaurantNav: NavItem[] = [
    { id: 'overview', label: 'Partner Analytics', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'orders', label: 'Live Squad Orders', icon: <ClipboardList className="h-4 w-4" />, badge: String(squads.filter((s) => s.status !== 'DELIVERED').length) },
    { id: 'demand', label: 'AI Demand Predictor', icon: <BrainCircuit className="h-4 w-4" />, badge: 'AI' },
    { id: 'menu', label: 'Menu & Prep Matrix', icon: <Store className="h-4 w-4" /> },
  ];

  const organizerNav: NavItem[] = [
    { id: 'overview', label: 'Events Console', icon: <CalendarDays className="h-4 w-4" /> },
    { id: 'create', label: 'Create Event', icon: <CalendarPlus className="h-4 w-4" /> },
    { id: 'packages', label: 'Bulk Food Packages', icon: <PackageCheck className="h-4 w-4" /> },
  ];

  const adminNav: NavItem[] = [
    { id: 'overview', label: 'Command Center', icon: <ShieldCheck className="h-4 w-4" /> },
    { id: 'heatmaps', label: 'Demand Heatmaps', icon: <Flame className="h-4 w-4" /> },
    { id: 'ops', label: 'Hubs & Partners', icon: <TrendingUp className="h-4 w-4" /> },
    { id: 'pitch', label: 'Business Case & Pitch', icon: <Presentation className="h-4 w-4" />, badge: 'FFT 2.0' },
  ];

  const currentNav =
    role === 'STUDENT' ? studentNav : role === 'RESTAURANT' ? restaurantNav : role === 'ORGANIZER' ? organizerNav : adminNav;
  const activeTabId =
    role === 'STUDENT' ? studentTab : role === 'RESTAURANT' ? restaurantTab : role === 'ORGANIZER' ? organizerTab : adminTab;

  const handleNavClick = (id: string) => {
    if (role === 'STUDENT') setStudentTab(id as any);
    else if (role === 'RESTAURANT') setRestaurantTab(id as any);
    else if (role === 'ORGANIZER') setOrganizerTab(id as any);
    else setAdminTab(id as any);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-charcoal-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-charcoal-950 text-white z-30 border-r border-white/5">
        {/* Brand */}
        <div className="px-5 py-5 border-b border-white/10">
          <button
            onClick={() => {
              setRole('STUDENT');
              setStudentTab('overview');
            }}
            className="flex items-center gap-3 text-left group"
          >
            <div className="h-10 w-10 rounded-xl gradient-swiggy flex items-center justify-center shadow-glow shrink-0">
              <span className="text-white font-extrabold text-lg tracking-tight">CS</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-[15px] tracking-tight text-white">CampusSync</span>
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-swiggy-500/20 text-swiggy-300 border border-swiggy-500/30">
                  AI
                </span>
              </div>
              <p className="text-[11px] text-charcoal-400">Swiggy Food for Thought 2.0</p>
            </div>
          </button>
        </div>

        {/* Role Switcher Card */}
        <div className="px-4 pt-4 pb-3 border-b border-white/10">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-charcoal-400 mb-2 px-1">Switch Experience</p>
          <div className="grid grid-cols-2 gap-1.5">
            {(['STUDENT', 'RESTAURANT', 'ORGANIZER', 'ADMIN'] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-all text-center ${
                  role === r
                    ? 'bg-swiggy-500 text-white shadow-sm'
                    : 'bg-white/5 text-charcoal-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {ROLE_META[r].short}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {currentNav.map((item) => {
            const active = activeTabId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all ${
                  active
                    ? 'bg-white/12 text-white shadow-sm border border-white/10'
                    : 'text-charcoal-300 hover:bg-white/5 hover:text-white border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className={active ? 'text-swiggy-400' : 'text-charcoal-400'}>{item.icon}</span>
                  {item.label}
                </span>
                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                      active ? 'bg-swiggy-500 text-white' : 'bg-white/10 text-charcoal-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Demo & Profile Footer */}
        <div className="p-3 border-t border-white/10 space-y-2">
          <button
            onClick={() => setChallengeModalOpen(true)}
            className="w-full rounded-xl gradient-swiggy px-3 py-2.5 text-xs font-bold text-white flex items-center justify-center gap-2 shadow-glow hover:brightness-105 transition"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            30-Min Challenge Demo
          </button>
          <div className="flex items-center justify-between px-2 py-1.5 rounded-xl bg-white/5">
            <div className="flex items-center gap-2 min-w-0">
              <div className="h-7 w-7 rounded-full bg-swiggy-500/20 text-swiggy-300 flex items-center justify-center text-[11px] font-bold shrink-0">
                {role === 'STUDENT' ? currentStudent.avatarInitials : role[0]}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-white truncate">
                  {role === 'STUDENT' ? currentStudent.name : ROLE_META[role].label}
                </p>
                <p className="text-[10px] text-charcoal-400 truncate">{ROLE_META[role].desc}</p>
              </div>
            </div>
            <button
              onClick={resetDemoData}
              title="Reset demonstration data"
              className="text-charcoal-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-charcoal-950/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-72 max-w-[85vw] bg-charcoal-950 text-white h-full flex flex-col p-4 z-10 animate-fade-in">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl gradient-swiggy flex items-center justify-center font-extrabold">CS</div>
                <div>
                  <p className="font-extrabold text-sm">CampusSync AI</p>
                  <p className="text-[10px] text-charcoal-400">Food for Thought 2.0</p>
                </div>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5 my-3">
              {(['STUDENT', 'RESTAURANT', 'ORGANIZER', 'ADMIN'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`rounded-lg px-2 py-2 text-[11px] font-semibold ${
                    role === r ? 'bg-swiggy-500 text-white' : 'bg-white/5 text-charcoal-300'
                  }`}
                >
                  {ROLE_META[r].short}
                </button>
              ))}
            </div>
            <nav className="flex-1 overflow-y-auto space-y-1">
              {currentNav.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    activeTabId === item.id ? 'bg-white/12 text-white' : 'text-charcoal-300 hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge && <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded">{item.badge}</span>}
                </button>
              ))}
            </nav>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setChallengeModalOpen(true);
              }}
              className="mt-3 w-full rounded-xl gradient-swiggy px-3 py-2.5 text-xs font-bold flex items-center justify-center gap-2"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Launch 30-Min Challenge
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Glass Header */}
        <header className="sticky top-0 z-20 glass-surface border-b border-charcoal-200/60 px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-charcoal-200 bg-white text-charcoal-700"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Campus Selector */}
            <div className="relative hidden sm:flex items-center">
              <MapPin className="h-4 w-4 text-swiggy-500 absolute left-3 pointer-events-none" />
              <select
                value={selectedCampus.id}
                onChange={(e) => setSelectedCampusId(e.target.value)}
                className="appearance-none rounded-xl border border-charcoal-200 bg-white pl-9 pr-8 py-1.5 text-xs font-bold text-charcoal-800 outline-none focus:border-swiggy-500 cursor-pointer"
              >
                {campuses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortName} • {c.city}
                  </option>
                ))}
              </select>
              <ChevronDown className="h-3.5 w-3.5 text-charcoal-400 absolute right-2.5 pointer-events-none" />
            </div>

            <div className="sm:hidden truncate">
              <p className="text-sm font-extrabold text-charcoal-900 truncate">Swiggy CampusSync AI</p>
              <p className="text-[10px] text-charcoal-500 truncate">{selectedCampus.shortName}</p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* MCP Status / Integration Activity Button */}
            <button
              onClick={() => setMcpPanelOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/80 px-2.5 sm:px-3 py-1.5 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100 transition"
              title="Open Integration Activity Panel"
            >
              <Activity className="h-3.5 w-3.5 text-indigo-600" />
              <span className="hidden md:inline">Simulated MCP</span>
              <span className="rounded-full bg-indigo-600 text-white px-1.5 py-0.5 text-[10px] leading-none">
                {mcpLogs.length}
              </span>
            </button>

            <button
              onClick={() => setChallengeModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-swiggy-500 hover:bg-swiggy-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition"
            >
              <Play className="h-3 w-3 fill-current" />
              90s Challenge
            </button>

            <span className={`hidden xl:inline-flex pill-badge ${ROLE_META[role].color}`}>{ROLE_META[role].label}</span>
          </div>
        </header>

        {/* Transparency Banner */}
        <div className="bg-charcoal-900 text-charcoal-200 px-4 sm:px-6 py-1.5 text-[11px] flex flex-wrap items-center justify-between gap-2">
          <p>
            <span className="font-bold text-swiggy-400">PROTOTYPE DISCLOSURE:</span> Using labelled demonstration data &amp;
            simulated MCP adapters. No live Swiggy orders, prices, payments, or official rewards are triggered.
          </p>
          <button
            onClick={() => setMcpPanelOpen(true)}
            className="text-swiggy-300 hover:text-swiggy-200 font-semibold underline underline-offset-2 shrink-0"
          >
            Inspect MCP status
          </button>
        </div>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto pb-24 lg:pb-10 animate-fade-in">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav (Student quick access) */}
      {role === 'STUDENT' && (
        <nav className="fixed bottom-0 inset-x-0 z-20 lg:hidden glass-surface border-t border-charcoal-200/80 px-2 py-1.5 grid grid-cols-5 gap-1">
          {[
            { id: 'overview', label: 'Home', icon: <Home className="h-4 w-4" /> },
            { id: 'ai-genie', label: 'Genie', icon: <Sparkles className="h-4 w-4" /> },
            { id: 'squad', label: 'Squad', icon: <Users className="h-4 w-4" /> },
            { id: 'budget', label: 'Budget', icon: <Wallet className="h-4 w-4" /> },
            { id: 'pickup', label: 'Hub', icon: <MapPin className="h-4 w-4" /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`flex flex-col items-center gap-0.5 py-1 rounded-xl text-[10px] font-semibold transition ${
                studentTab === item.id ? 'text-swiggy-600 bg-swiggy-50' : 'text-charcoal-500'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
};
