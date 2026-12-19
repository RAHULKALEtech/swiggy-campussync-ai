import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AdminTab,
  Campus,
  CampusEvent,
  CommunityGroup,
  FoodSquad,
  HistoricalOrder,
  McpLogEntry,
  MenuItem,
  OrderStatus,
  OrganizerTab,
  RedeemableOffer,
  Restaurant,
  RestaurantTab,
  RewardChallenge,
  SquadCartItem,
  StudentProfile,
  StudentTab,
  UserRole,
} from '../types';
import {
  CAMPUSES,
  DEMO_CHALLENGES,
  DEMO_COMMUNITIES,
  DEMO_EVENTS,
  DEMO_MENU_ITEMS,
  DEMO_OFFERS,
  DEMO_ORDERS_HISTORY,
  DEMO_RESTAURANTS,
  DEMO_SQUADS,
  DEMO_STUDENTS,
} from '../data/demoData';
import { subscribeMcpLogs, swiggyMcpAdapter } from '../services/swiggyMcpAdapter';
import { clearPersistedState, loadPersistedState, savePersistedState } from '../services/storageService';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: 'success' | 'info' | 'warning';
}

interface PersistedSlice {
  squads: FoodSquad[];
  ordersHistory: HistoricalOrder[];
  events: CampusEvent[];
  communities: CommunityGroup[];
  challenges: RewardChallenge[];
  offers: RedeemableOffer[];
  studentPoints: number;
  selectedCampusId: string;
  selectedBreakWindowId: string;
  selectedPickupHubId: string;
}

interface AppContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  studentTab: StudentTab;
  setStudentTab: (tab: StudentTab) => void;
  restaurantTab: RestaurantTab;
  setRestaurantTab: (tab: RestaurantTab) => void;
  organizerTab: OrganizerTab;
  setOrganizerTab: (tab: OrganizerTab) => void;
  adminTab: AdminTab;
  setAdminTab: (tab: AdminTab) => void;

  campuses: Campus[];
  selectedCampus: Campus;
  setSelectedCampusId: (id: string) => void;

  students: StudentProfile[];
  currentStudent: StudentProfile;
  restaurants: Restaurant[];
  menuItems: MenuItem[];

  squads: FoodSquad[];
  activeSquadId: string;
  setActiveSquadId: (id: string) => void;
  activeSquad: FoodSquad | undefined;
  createSquad: (params: {
    name: string;
    pickupHubId: string;
    pickupWindow: string;
    deadlineMinutes: number;
    notes?: string;
    isChallengeDemo?: boolean;
  }) => FoodSquad;
  joinSquadByCode: (code: string, memberId?: string) => { ok: boolean; message: string; squad?: FoodSquad };
  addItemToSquad: (squadId: string, item: SquadCartItem) => void;
  removeItemFromSquad: (squadId: string, memberId: string, itemId: string) => void;
  checkoutSquad: (squadId: string) => Promise<void>;
  updateSquadStatus: (squadId: string, status: OrderStatus) => void;
  updateSquadHub: (squadId: string, pickupHubId: string) => void;

  ordersHistory: HistoricalOrder[];
  events: CampusEvent[];
  createEvent: (evt: Omit<CampusEvent, 'id' | 'preordersCount' | 'estimatedRevenue' | 'status'>) => void;
  bookEventPackage: (eventId: string, packageId: string, units: number) => void;

  communities: CommunityGroup[];
  toggleCommunityJoin: (id: string) => void;

  challenges: RewardChallenge[];
  claimChallenge: (id: string) => void;
  offers: RedeemableOffer[];
  redeemOffer: (id: string) => void;

  selectedBreakWindowId: string;
  setSelectedBreakWindowId: (id: string) => void;
  selectedPickupHubId: string;
  setSelectedPickupHubId: (id: string) => void;

  mcpLogs: McpLogEntry[];
  mcpPanelOpen: boolean;
  setMcpPanelOpen: (open: boolean) => void;

  challengeModalOpen: boolean;
  setChallengeModalOpen: (open: boolean) => void;
  launchChallengeDemoSquad: () => FoodSquad;

  toasts: ToastMessage[];
  pushToast: (title: string, description?: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;

  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const initialPersisted: PersistedSlice = {
  squads: DEMO_SQUADS,
  ordersHistory: DEMO_ORDERS_HISTORY,
  events: DEMO_EVENTS,
  communities: DEMO_COMMUNITIES,
  challenges: DEMO_CHALLENGES,
  offers: DEMO_OFFERS,
  studentPoints: DEMO_STUDENTS[0].points,
  selectedCampusId: CAMPUSES[0].id,
  selectedBreakWindowId: 'brk-2',
  selectedPickupHubId: 'hub-cse',
};

function generateFiveDigitCode(existing: Set<string>): string {
  for (let i = 0; i < 25; i++) {
    const code = String(Math.floor(10000 + Math.random() * 90000));
    if (!existing.has(code)) return code;
  }
  return '55209';
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const loaded = useMemo(() => loadPersistedState<PersistedSlice>(initialPersisted), []);

  const [role, setRole] = useState<UserRole>('STUDENT');
  const [studentTab, setStudentTab] = useState<StudentTab>('overview');
  const [restaurantTab, setRestaurantTab] = useState<RestaurantTab>('overview');
  const [organizerTab, setOrganizerTab] = useState<OrganizerTab>('overview');
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');

  const [selectedCampusId, setSelectedCampusId] = useState(loaded.selectedCampusId);
  const [squads, setSquads] = useState<FoodSquad[]>(loaded.squads);
  const [activeSquadId, setActiveSquadId] = useState<string>(loaded.squads[0]?.id ?? '');
  const [ordersHistory, setOrdersHistory] = useState<HistoricalOrder[]>(loaded.ordersHistory);
  const [events, setEvents] = useState<CampusEvent[]>(loaded.events);
  const [communities, setCommunities] = useState<CommunityGroup[]>(loaded.communities);
  const [challenges, setChallenges] = useState<RewardChallenge[]>(loaded.challenges);
  const [offers, setOffers] = useState<RedeemableOffer[]>(loaded.offers);
  const [studentPoints, setStudentPoints] = useState<number>(loaded.studentPoints);
  const [selectedBreakWindowId, setSelectedBreakWindowId] = useState<string>(loaded.selectedBreakWindowId);
  const [selectedPickupHubId, setSelectedPickupHubId] = useState<string>(loaded.selectedPickupHubId);

  const [mcpLogs, setMcpLogs] = useState<McpLogEntry[]>([
    {
      id: 'mcp-boot',
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      toolName: 'runtime.inspectMcpServers',
      mode: 'SIMULATED_DEMO',
      status: 'UNAVAILABLE',
      latencyMs: 8,
      summary: 'No Swiggy MCP server detected in workspace runtime. Activated labelled SIMULATED_DEMO adapters.',
      payloadPreview: JSON.stringify({ detected: ['google-developer-knowledge'], swiggyMcp: false }),
    },
  ]);
  const [mcpPanelOpen, setMcpPanelOpen] = useState(false);
  const [challengeModalOpen, setChallengeModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    return subscribeMcpLogs((entry) => {
      setMcpLogs((prev) => [entry, ...prev].slice(0, 40));
    });
  }, []);

  useEffect(() => {
    savePersistedState<PersistedSlice>({
      squads,
      ordersHistory,
      events,
      communities,
      challenges,
      offers,
      studentPoints,
      selectedCampusId,
      selectedBreakWindowId,
      selectedPickupHubId,
    });
  }, [
    squads,
    ordersHistory,
    events,
    communities,
    challenges,
    offers,
    studentPoints,
    selectedCampusId,
    selectedBreakWindowId,
    selectedPickupHubId,
  ]);

  const selectedCampus = useMemo(
    () => CAMPUSES.find((c) => c.id === selectedCampusId) ?? CAMPUSES[0],
    [selectedCampusId],
  );

  const currentStudent: StudentProfile = useMemo(
    () => ({ ...DEMO_STUDENTS[0], points: studentPoints }),
    [studentPoints],
  );

  const activeSquad = useMemo(
    () => squads.find((s) => s.id === activeSquadId) ?? squads[0],
    [squads, activeSquadId],
  );

  const pushToast = (title: string, description?: string, tone: ToastMessage['tone'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, title, description, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const createSquad: AppContextValue['createSquad'] = (params) => {
    const existingCodes = new Set(squads.map((s) => s.code));
    const code = generateFiveDigitCode(existingCodes);
    const newSquad: FoodSquad = {
      id: `squad-${Date.now()}`,
      code,
      name: params.name.trim() || 'Campus Food Squad',
      hostId: currentStudent.id,
      campusId: selectedCampus.id,
      pickupHubId: params.pickupHubId,
      pickupWindow: params.pickupWindow,
      deadlineMinutes: params.deadlineMinutes,
      deadlineLabel: `Closes in ${params.deadlineMinutes} min`,
      status: 'OPEN',
      memberIds: [currentStudent.id],
      items: [],
      deliveryFeeNormal: 40,
      deliveryFeeSquad: 0,
      groupDiscountPercent: 12,
      createdAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      notes: params.notes,
      isChallengeDemo: params.isChallengeDemo,
    };
    setSquads((prev) => [newSquad, ...prev]);
    setActiveSquadId(newSquad.id);
    pushToast(`Squad "${newSquad.name}" created!`, `Share 5-digit code: ${code}`, 'success');
    return newSquad;
  };

  const joinSquadByCode: AppContextValue['joinSquadByCode'] = (code, memberId = currentStudent.id) => {
    const cleaned = code.trim();
    if (!/^\d{5}$/.test(cleaned)) {
      return { ok: false, message: 'Enter a valid 5-digit squad invitation code.' };
    }
    const target = squads.find((s) => s.code === cleaned);
    if (!target) {
      return { ok: false, message: `No active demo squad found for code ${cleaned}. Try 48291, 73105, or 90412.` };
    }
    if (!target.memberIds.includes(memberId)) {
      setSquads((prev) =>
        prev.map((s) => (s.id === target.id ? { ...s, memberIds: [...s.memberIds, memberId] } : s)),
      );
    }
    setActiveSquadId(target.id);
    const member = DEMO_STUDENTS.find((s) => s.id === memberId);
    pushToast(`${member?.name ?? 'Student'} joined "${target.name}"`, `Code ${cleaned} verified`, 'success');
    return { ok: true, message: `Joined ${target.name}`, squad: target };
  };

  const addItemToSquad = (squadId: string, item: SquadCartItem) => {
    setSquads((prev) =>
      prev.map((s) => {
        if (s.id !== squadId) return s;
        const existingIdx = s.items.findIndex((i) => i.memberId === item.memberId && i.itemId === item.itemId);
        const updatedItems =
          existingIdx > -1
            ? s.items.map((i, idx) => (idx === existingIdx ? { ...i, quantity: i.quantity + item.quantity } : i))
            : [...s.items, item];
        const memberIds = s.memberIds.includes(item.memberId) ? s.memberIds : [...s.memberIds, item.memberId];
        return { ...s, memberIds, items: updatedItems };
      }),
    );
    pushToast(`Added to squad cart`, `${item.itemName} for ${item.memberName}`, 'info');
  };

  const removeItemFromSquad = (squadId: string, memberId: string, itemId: string) => {
    setSquads((prev) =>
      prev.map((s) =>
        s.id === squadId
          ? { ...s, items: s.items.filter((i) => !(i.memberId === memberId && i.itemId === itemId)) }
          : s,
      ),
    );
  };

  const updateSquadStatus = (squadId: string, status: OrderStatus) => {
    setSquads((prev) =>
      prev.map((s) => {
        if (s.id !== squadId) return s;
        const qrPayload =
          status === 'PACKED' || status === 'AT_HUB' || status === 'PLACED'
            ? s.qrPayload ?? `CAMPUSSYNC:${s.code}:${s.pickupHubId.toUpperCase()}:DEMO`
            : s.qrPayload;
        return { ...s, status, qrPayload };
      }),
    );
    pushToast(`Order status updated`, `Squad moved to ${status.replace('_', ' ')}`, 'info');
  };

  const updateSquadHub = (squadId: string, pickupHubId: string) => {
    setSquads((prev) => prev.map((s) => (s.id === squadId ? { ...s, pickupHubId } : s)));
  };

  const checkoutSquad = async (squadId: string) => {
    const target = squads.find((s) => s.id === squadId);
    if (!target || target.items.length === 0) return;

    const rawSubtotal = target.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const groupDisc = Math.round(rawSubtotal * (target.groupDiscountPercent / 100));
    const finalTotal = rawSubtotal - groupDisc;
    const savedAmount = groupDisc + target.deliveryFeeNormal;
    const hub = selectedCampus.pickupHubs.find((h) => h.id === target.pickupHubId);

    const res = await swiggyMcpAdapter.simulateSquadCheckout({
      squadCode: target.code,
      memberCount: target.memberIds.length,
      totalAmount: finalTotal,
      pickupHub: hub?.name ?? 'Main Gate',
    });

    const primaryRest = DEMO_RESTAURANTS.find((r) => r.id === target.items[0]?.restaurantId) ?? DEMO_RESTAURANTS[0];

    setSquads((prev) =>
      prev.map((s) =>
        s.id === squadId
          ? {
              ...s,
              status: 'PLACED',
              qrPayload: `CAMPUSSYNC:${s.code}:${hub?.id.toUpperCase() ?? 'HUB'}:${res.orderRef}`,
            }
          : s,
      ),
    );

    const newOrder: HistoricalOrder = {
      id: res.orderRef,
      squadCode: target.code,
      squadName: target.name,
      restaurantId: primaryRest.id,
      restaurantName: primaryRest.name,
      pickupHubName: hub?.name ?? 'Main Gate',
      date: 'Just now (Demo)',
      itemCount: target.items.reduce((sum, i) => sum + i.quantity, 0),
      totalAmount: finalTotal,
      savedAmount,
      status: 'PLACED',
      memberCount: target.memberIds.length,
    };

    setOrdersHistory((prev) => [newOrder, ...prev]);
    setStudentPoints((pts) => pts + 120);
    pushToast(
      `Demo Squad Order Placed!`,
      `${res.orderRef} • Saved ₹${savedAmount} • +120 Passport pts`,
      'success',
    );
  };

  const createEvent: AppContextValue['createEvent'] = (evt) => {
    const newEvent: CampusEvent = {
      ...evt,
      id: `evt-${Date.now()}`,
      preordersCount: 0,
      estimatedRevenue: 0,
      status: 'UPCOMING',
    };
    setEvents((prev) => [newEvent, ...prev]);
    pushToast(`Event "${newEvent.title}" published`, 'Preorder menus are now live in Student Events view', 'success');
  };

  const bookEventPackage = (eventId: string, packageId: string, units: number) => {
    setEvents((prev) =>
      prev.map((evt) => {
        if (evt.id !== eventId) return evt;
        const packages = evt.packages.map((p) =>
          p.id === packageId ? { ...p, bookedUnits: p.bookedUnits + units } : p,
        );
        const booked = packages.reduce((s, p) => s + p.bookedUnits, 0);
        const revenue = packages.reduce((s, p) => s + p.bookedUnits * p.pricePerHead, 0);
        return { ...evt, packages, preordersCount: booked, estimatedRevenue: revenue };
      }),
    );
    setStudentPoints((p) => p + 60);
    pushToast(`Event meal preordered!`, `${units} unit(s) reserved (demo) • +60 Passport pts`, 'success');
  };

  const toggleCommunityJoin = (id: string) => {
    setCommunities((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextJoined = !c.joined;
        pushToast(
          nextJoined ? `Joined ${c.name}` : `Left ${c.name}`,
          nextJoined ? c.recurringSchedule : undefined,
          'info',
        );
        return { ...c, joined: nextJoined, membersCount: c.membersCount + (nextJoined ? 1 : -1) };
      }),
    );
  };

  const claimChallenge = (id: string) => {
    const ch = challenges.find((c) => c.id === id);
    if (!ch || ch.claimed || ch.progress < ch.target) return;
    setChallenges((prev) => prev.map((c) => (c.id === id ? { ...c, claimed: true } : c)));
    setStudentPoints((p) => p + ch.points);
    pushToast(`+${ch.points} Demo Points Claimed!`, ch.title, 'success');
  };

  const redeemOffer = (id: string) => {
    const off = offers.find((o) => o.id === id);
    if (!off || off.redeemed) return;
    if (studentPoints < off.pointsCost) {
      pushToast(`Need ${off.pointsCost - studentPoints} more points`, 'Complete challenges or squad orders', 'warning');
      return;
    }
    setOffers((prev) => prev.map((o) => (o.id === id ? { ...o, redeemed: true } : o)));
    setStudentPoints((p) => p - off.pointsCost);
    pushToast(`Demo Reward Unlocked: ${off.code}`, 'Simulated offer — not officially issued by Swiggy', 'success');
  };

  const launchChallengeDemoSquad = () => {
    const existing = squads.find((s) => s.isChallengeDemo);
    if (existing) {
      setActiveSquadId(existing.id);
      return existing;
    }
    const code = '30599';
    const challengeSquad: FoodSquad = {
      id: 'squad-challenge-30m',
      code,
      name: '30-Min Campus Challenge Squad',
      hostId: 'stu-aarav',
      campusId: selectedCampus.id,
      pickupHubId: 'hub-cse',
      pickupWindow: '12:50 PM – 1:20 PM',
      deadlineMinutes: 8,
      deadlineLabel: 'Challenge Live • 8 min left',
      status: 'OPEN',
      memberIds: ['stu-aarav'],
      items: [],
      deliveryFeeNormal: 40,
      deliveryFeeSquad: 0,
      groupDiscountPercent: 15,
      createdAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      notes: 'Signature Food for Thought 2.0 5-student interactive demonstration.',
      isChallengeDemo: true,
    };
    setSquads((prev) => [challengeSquad, ...prev]);
    setActiveSquadId(challengeSquad.id);
    return challengeSquad;
  };

  const resetDemoData = () => {
    clearPersistedState();
    setSquads(DEMO_SQUADS);
    setActiveSquadId(DEMO_SQUADS[0].id);
    setOrdersHistory(DEMO_ORDERS_HISTORY);
    setEvents(DEMO_EVENTS);
    setCommunities(DEMO_COMMUNITIES);
    setChallenges(DEMO_CHALLENGES);
    setOffers(DEMO_OFFERS);
    setStudentPoints(DEMO_STUDENTS[0].points);
    setSelectedCampusId(CAMPUSES[0].id);
    setSelectedBreakWindowId('brk-2');
    setSelectedPickupHubId('hub-cse');
    pushToast('Demo environment reset', 'All sample squads, events, and rewards restored', 'info');
  };

  const value: AppContextValue = {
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
    campuses: CAMPUSES,
    selectedCampus,
    setSelectedCampusId,
    students: DEMO_STUDENTS,
    currentStudent,
    restaurants: DEMO_RESTAURANTS,
    menuItems: DEMO_MENU_ITEMS,
    squads,
    activeSquadId,
    setActiveSquadId,
    activeSquad,
    createSquad,
    joinSquadByCode,
    addItemToSquad,
    removeItemFromSquad,
    checkoutSquad,
    updateSquadStatus,
    updateSquadHub,
    ordersHistory,
    events,
    createEvent,
    bookEventPackage,
    communities,
    toggleCommunityJoin,
    challenges,
    claimChallenge,
    offers,
    redeemOffer,
    selectedBreakWindowId,
    setSelectedBreakWindowId,
    selectedPickupHubId,
    setSelectedPickupHubId,
    mcpLogs,
    mcpPanelOpen,
    setMcpPanelOpen,
    challengeModalOpen,
    setChallengeModalOpen,
    launchChallengeDemoSquad,
    toasts,
    pushToast,
    dismissToast,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
