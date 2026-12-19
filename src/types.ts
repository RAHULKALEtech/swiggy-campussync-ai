export type UserRole = 'STUDENT' | 'RESTAURANT' | 'ORGANIZER' | 'ADMIN';

export type StudentTab =
  | 'overview'
  | 'ai-genie'
  | 'squad'
  | 'budget'
  | 'radar'
  | 'pickup'
  | 'community'
  | 'dineout'
  | 'events'
  | 'passport';

export type RestaurantTab = 'overview' | 'orders' | 'demand' | 'menu';
export type OrganizerTab = 'overview' | 'create' | 'packages';
export type AdminTab = 'overview' | 'heatmaps' | 'ops' | 'pitch';

export type DietaryType = 'veg' | 'non-veg' | 'vegan' | 'egg';

export interface Campus {
  id: string;
  name: string;
  shortName: string;
  city: string;
  studentsCount: number;
  activeSquadsNow: number;
  avgSavingsPercent: number;
  pickupHubs: PickupHub[];
}

export interface PickupHub {
  id: string;
  name: string;
  landmark: string;
  walkTimeMin: number;
  capacity: number;
  activeOrders: number;
  instructions: string;
  coordinates: { x: number; y: number }; // % on campus map
}

export interface StudentProfile {
  id: string;
  name: string;
  avatarInitials: string;
  avatarColor: string;
  department: string;
  year: string;
  hostel: string;
  budget: number;
  dietaryPref: 'veg' | 'non-veg' | 'vegan' | 'any';
  favoriteCategories: string[];
  points: number;
  streakDays: number;
  ordersCompleted: number;
  groupSavings: number;
  badges: string[];
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  avgPrepMin: number;
  distanceKm: number;
  campusDeliveryMin: number;
  priceForTwo: number;
  studentDiscountPercent: number;
  minGroupSizeForFreeDelivery: number;
  isDineoutPartner: boolean;
  dineoutOffer?: string;
  dineoutAmbiance?: string;
  trendingTag?: string;
  bannerGradient: string;
  accentColor: string;
  emoji: string;
  isOpen: boolean;
  totalOrdersToday: number;
  revenueToday: number;
  demandLevel: 'Low' | 'Moderate' | 'High' | 'Peak';
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  category: 'Bowls' | 'Wraps & Rolls' | 'Thali' | 'Biryani' | 'Snacks' | 'Beverages' | 'Healthy' | 'South Indian' | 'Burgers' | 'Dessert';
  dietary: DietaryType;
  prepTimeMin: number;
  calories: number;
  proteinGrams: number;
  rating: number;
  ordersThisWeek: number;
  isTrending?: boolean;
  isBudgetPick?: boolean;
  isFilling?: boolean;
  tags: string[];
  emoji: string;
}

export interface SquadCartItem {
  memberId: string;
  memberName: string;
  itemId: string;
  restaurantId: string;
  itemName: string;
  price: number;
  quantity: number;
  dietary: DietaryType;
}

export type OrderStatus = 'OPEN' | 'PLACED' | 'ACCEPTED' | 'PREPARING' | 'PACKED' | 'AT_HUB' | 'DELIVERED';

export interface FoodSquad {
  id: string;
  code: string; // 5-digit unique code
  name: string;
  hostId: string;
  campusId: string;
  pickupHubId: string;
  pickupWindow: string;
  deadlineMinutes: number;
  deadlineLabel: string;
  status: OrderStatus;
  memberIds: string[];
  items: SquadCartItem[];
  deliveryFeeNormal: number;
  deliveryFeeSquad: number;
  groupDiscountPercent: number;
  createdAt: string;
  notes?: string;
  isChallengeDemo?: boolean;
  qrPayload?: string;
}

export interface HistoricalOrder {
  id: string;
  squadCode?: string;
  squadName?: string;
  restaurantId: string;
  restaurantName: string;
  pickupHubName: string;
  date: string;
  itemCount: number;
  totalAmount: number;
  savedAmount: number;
  status: OrderStatus;
  memberCount: number;
}

export interface CampusEvent {
  id: string;
  title: string;
  type: 'Hackathon' | 'College Fest' | 'Workshop' | 'Sports' | 'Cultural Night' | 'Tech Talk';
  location: string;
  date: string;
  timeWindow: string;
  preorderDeadline: string;
  expectedAttendees: number;
  preordersCount: number;
  status: 'LIVE' | 'UPCOMING' | 'COMPLETED';
  organizerName: string;
  description: string;
  packages: EventFoodPackage[];
  estimatedRevenue: number;
}

export interface EventFoodPackage {
  id: string;
  name: string;
  pricePerHead: number;
  itemsIncluded: string[];
  dietary: 'veg' | 'non-veg' | 'mixed';
  minUnits: number;
  bookedUnits: number;
}

export interface CommunityGroup {
  id: string;
  name: string;
  description: string;
  membersCount: number;
  category: string;
  recurringSchedule: string;
  activeChallenge: string;
  badgeEmoji: string;
  joined: boolean;
  recentActivity: string;
}

export interface RewardChallenge {
  id: string;
  title: string;
  description: string;
  type: 'Daily' | 'Weekly' | 'Milestone';
  progress: number;
  target: number;
  points: number;
  claimed: boolean;
  badgeIcon: string;
}

export interface RedeemableOffer {
  id: string;
  title: string;
  partner: string;
  pointsCost: number;
  code: string;
  description: string;
  redeemed: boolean;
  isDemoOnly: true;
}

export interface McpLogEntry {
  id: string;
  timestamp: string;
  toolName: string;
  mode: 'SIMULATED_DEMO' | 'REAL_MCP';
  status: 'SUCCESS' | 'UNAVAILABLE' | 'FALLBACK';
  latencyMs: number;
  summary: string;
  payloadPreview: string;
}

export interface BreakWindow {
  id: string;
  label: string;
  startTime: string;
  endTime: string;
  slotStatus: 'AVAILABLE' | 'FILLING_FAST' | 'CUTOFF_SOON';
  cutoffInMin: number;
  supportedRestaurants: string[];
  deliveryNote: string;
  fulfillmentVerified: boolean;
}

export interface AiRecommendation {
  item: MenuItem;
  restaurant: Restaurant;
  reason: string;
  matchScore: number;
  effectivePrice: number;
  estimatedEtaMin: number;
}

export interface AiGenieMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  parsedIntent?: {
    budget?: number;
    maxMinutes?: number;
    dietary?: string;
    groupSize?: number;
    tags?: string[];
  };
  recommendations?: AiRecommendation[];
  comboSuggestion?: {
    title: string;
    items: string[];
    totalPrice: number;
    perPerson: number;
    savings: number;
  };
  dataLabel?: string;
}
