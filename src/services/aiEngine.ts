import { AiGenieMessage, AiRecommendation, MenuItem, Restaurant } from '../types';

/**
 * Local CampusSync AI Engine (Demonstration Intelligence)
 * ------------------------------------------------------
 * Parses natural-language student prompts for budget, time constraints,
 * dietary needs, group size, and taste/category tags — returning explainable
 * structured recommendations from the demonstration catalog.
 *
 * Optionally pluggable with a live LLM endpoint via VITE_AI_API_ENDPOINT.
 */

export interface DemandPredictionInput {
  dayType: 'Weekday' | 'Friday' | 'Weekend' | 'Exam Week';
  timeSlot: 'Morning (8–11 AM)' | 'Lunch (12–2 PM)' | 'Break (4–6 PM)' | 'Dinner (7–10 PM)' | 'Late Night (10 PM–1 AM)';
  category: string;
  eventScale: 'None' | 'Small Workshop (80)' | 'Hackathon (320)' | 'Cultural Fest (1200)';
  weather: 'Clear' | 'Rainy' | 'Hot';
}

export interface DemandPredictionOutput {
  expectedOrders: number;
  expectedSquadShare: number;
  peakWindow: string;
  confidenceLabel: string;
  topCategories: { name: string; share: number }[];
  prepSuggestions: string[];
  revenueEstimate: number;
  riderBatchCount: number;
  isSimulated: true;
}

export function parseStudentQuery(query: string) {
  const lower = query.toLowerCase();

  // Extract budget like "₹100", "under 80", "rs 150", "120 rupees"
  let budget: number | undefined;
  const budgetMatch =
    lower.match(/(?:₹|rs\.?\s*|under\s+|below\s+|within\s+|have\s+)(\d{2,4})/) ||
    lower.match(/(\d{2,4})\s*(?:rs|rupees|inr|bucks)/);
  if (budgetMatch) {
    budget = Math.min(2000, Math.max(40, parseInt(budgetMatch[1], 10)));
  }

  // Extract time constraint like "20 min", "15 minutes", "before lecture", "quick"
  let maxMinutes: number | undefined;
  const timeMatch = lower.match(/(\d{1,2})\s*(?:min|mins|minutes)/);
  if (timeMatch) {
    maxMinutes = parseInt(timeMatch[1], 10);
  } else if (lower.includes('lecture') || lower.includes('quick') || lower.includes('fast') || lower.includes('hurry')) {
    maxMinutes = 20;
  }

  // Dietary preference
  let dietary: string | undefined;
  if (lower.includes('vegan') || lower.includes('plant')) dietary = 'vegan';
  else if (lower.includes('non-veg') || lower.includes('non veg') || lower.includes('chicken') || lower.includes('meat')) dietary = 'non-veg';
  else if (lower.includes('veg') || lower.includes('vegetarian') || lower.includes('paneer')) dietary = 'veg';
  else if (lower.includes('egg')) dietary = 'egg';

  // Group intent
  let groupSize: number | undefined;
  const groupMatch = lower.match(/(\d)\s*(?:friends|people|students|members|group|squad)/);
  if (groupMatch) groupSize = parseInt(groupMatch[1], 10);
  else if (lower.includes('group') || lower.includes('squad') || lower.includes('friends') || lower.includes('share')) groupSize = 4;

  // Tags
  const tags: string[] = [];
  if (lower.includes('filling') || lower.includes('heavy') || lower.includes('hungry')) tags.push('filling');
  if (lower.includes('protein') || lower.includes('gym')) tags.push('high-protein');
  if (lower.includes('healthy') || lower.includes('light') || lower.includes('diet')) tags.push('healthy');
  if (lower.includes('spicy')) tags.push('spicy');
  if (lower.includes('coffee') || lower.includes('study') || lower.includes('exam') || lower.includes('caffeine')) tags.push('study-fuel');
  if (lower.includes('sweet') || lower.includes('dessert')) tags.push('sweet');
  if (lower.includes('biryani')) tags.push('biryani');
  if (lower.includes('dosa') || lower.includes('idli') || lower.includes('south')) tags.push('south');

  return { budget, maxMinutes, dietary, groupSize, tags };
}

export function generateAiFoodGenieReply(
  query: string,
  items: MenuItem[],
  restaurants: Restaurant[],
): AiGenieMessage {
  const intent = parseStudentQuery(query);
  const restMap = new Map(restaurants.map((r) => [r.id, r]));

  const scored: AiRecommendation[] = items
    .map((item) => {
      const restaurant = restMap.get(item.restaurantId);
      if (!restaurant) return null;

      let score = 55;
      const reasons: string[] = [];
      const eta = Math.min(35, restaurant.campusDeliveryMin);

      if (intent.dietary) {
        if (intent.dietary === 'vegan' && item.dietary !== 'vegan') return null;
        if (intent.dietary === 'veg' && item.dietary !== 'veg' && item.dietary !== 'vegan') return null;
        if (intent.dietary === 'non-veg' && item.dietary !== 'non-veg') return null;
        if (intent.dietary === 'egg' && item.dietary !== 'egg') return null;
        score += 18;
        reasons.push(`Matches ${intent.dietary} preference`);
      }

      if (intent.budget) {
        if (item.price <= intent.budget) {
          score += 20;
          const left = intent.budget - item.price;
          reasons.push(left > 0 ? `Within ₹${intent.budget} (saves ₹${left})` : `Hits ₹${intent.budget} budget exactly`);
        } else {
          score -= Math.min(45, (item.price - intent.budget) * 0.7);
        }
      }

      if (intent.maxMinutes) {
        if (eta <= intent.maxMinutes) {
          score += 16;
          reasons.push(`Est. ${eta} min delivery fits your ${intent.maxMinutes}-min window`);
        } else {
          score -= 22;
        }
      }

      if (intent.tags.includes('filling') && item.isFilling) {
        score += 14;
        reasons.push(`Filling (${item.calories} kcal, ${item.proteinGrams}g protein)`);
      }
      if (intent.tags.includes('high-protein') && item.proteinGrams >= 18) {
        score += 16;
        reasons.push(`${item.proteinGrams}g protein boost`);
      }
      if (intent.tags.includes('healthy') && (item.category === 'Healthy' || item.tags.includes('healthy'))) {
        score += 16;
        reasons.push('Balanced nutrition pick');
      }
      if (intent.tags.includes('spicy') && item.tags.includes('spicy')) {
        score += 12;
        reasons.push('Spicy campus favourite');
      }
      if (intent.tags.includes('study-fuel') && (item.tags.includes('study-fuel') || item.tags.includes('caffeine'))) {
        score += 15;
        reasons.push('Study & caffeine friendly');
      }
      if (intent.tags.includes('sweet') && item.category === 'Dessert') {
        score += 16;
        reasons.push('Sweet shareable treat');
      }
      if (intent.tags.includes('biryani') && item.category === 'Biryani') {
        score += 22;
        reasons.push('Dum biryani match');
      }
      if (intent.tags.includes('south') && item.category === 'South Indian') {
        score += 20;
        reasons.push('Fresh South Indian pick');
      }

      if (item.isTrending) score += 6;
      if (reasons.length === 0) {
        reasons.push(`Popular campus pick (${item.rating}★, ${item.ordersThisWeek} weekly demo orders)`);
      }

      return {
        item,
        restaurant,
        reason: reasons.slice(0, 2).join(' • '),
        matchScore: Math.max(40, Math.min(99, Math.round(score))),
        effectivePrice: item.price,
        estimatedEtaMin: eta,
      };
    })
    .filter((x): x is AiRecommendation => x !== null)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 4);

  const summaryBits: string[] = [];
  if (intent.budget) summaryBits.push(`budget ≤ ₹${intent.budget}`);
  if (intent.maxMinutes) summaryBits.push(`under ${intent.maxMinutes} min`);
  if (intent.dietary) summaryBits.push(intent.dietary);
  if (intent.groupSize) summaryBits.push(`group of ${intent.groupSize}`);

  const introText =
    scored.length > 0
      ? summaryBits.length > 0
        ? `Based on your constraints (${summaryBits.join(', ')}), here are the best demonstration matches from CampusSync partners:`
        : `Here are the smartest campus food matches right now based on student popularity, prep time, and value:`
      : `I couldn't find an exact demo item matching all constraints simultaneously — try relaxing the budget or dietary filter.`;

  let comboSuggestion: AiGenieMessage['comboSuggestion'];
  if (intent.groupSize && scored.length >= 2) {
    const pickItems = scored.slice(0, Math.min(4, scored.length));
    const rawTotal = pickItems.reduce((sum, r) => sum + r.item.price, 0);
    const groupDisc = Math.round(rawTotal * 0.12);
    const deliverySaved = 40;
    comboSuggestion = {
      title: `AI Smart Squad Combo (${intent.groupSize} members)`,
      items: pickItems.map((p) => `${p.item.name} (₹${p.item.price})`),
      totalPrice: rawTotal - groupDisc,
      perPerson: Math.round((rawTotal - groupDisc) / pickItems.length),
      savings: groupDisc + deliverySaved,
    };
  }

  return {
    id: `ai-${Date.now()}`,
    sender: 'assistant',
    text: introText,
    timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    parsedIntent: intent,
    recommendations: scored,
    comboSuggestion,
    dataLabel: 'Demonstration catalog • Simulated delivery estimates',
  };
}

export function predictCampusDemand(input: DemandPredictionInput): DemandPredictionOutput {
  const dayMultiplier =
    input.dayType === 'Friday' ? 1.28 : input.dayType === 'Weekend' ? 1.35 : input.dayType === 'Exam Week' ? 1.22 : 1.0;

  const slotBase: Record<DemandPredictionInput['timeSlot'], { orders: number; peak: string; squadShare: number }> = {
    'Morning (8–11 AM)': { orders: 68, peak: '10:25 AM – 10:50 AM', squadShare: 32 },
    'Lunch (12–2 PM)': { orders: 194, peak: '12:55 PM – 1:30 PM', squadShare: 72 },
    'Break (4–6 PM)': { orders: 126, peak: '4:35 PM – 5:15 PM', squadShare: 58 },
    'Dinner (7–10 PM)': { orders: 218, peak: '8:15 PM – 9:30 PM', squadShare: 78 },
    'Late Night (10 PM–1 AM)': { orders: 132, peak: '10:45 PM – 11:45 PM', squadShare: 84 },
  };

  const eventBoost =
    input.eventScale === 'Cultural Fest (1200)'
      ? 240
      : input.eventScale === 'Hackathon (320)'
      ? 110
      : input.eventScale === 'Small Workshop (80)'
      ? 35
      : 0;

  const weatherMultiplier = input.weather === 'Rainy' ? 1.24 : input.weather === 'Hot' ? 1.08 : 1.0;

  const base = slotBase[input.timeSlot];
  const expectedOrders = Math.round(base.orders * dayMultiplier * weatherMultiplier + eventBoost);
  const expectedSquadShare = Math.min(92, Math.round(base.squadShare + (input.weather === 'Rainy' ? 6 : 0) + (eventBoost > 0 ? 5 : 0)));
  const avgOrderVal = input.category === 'Biryani' ? 215 : input.category === 'South Indian' ? 118 : 164;
  const revenueEstimate = expectedOrders * avgOrderVal;
  const riderBatchCount = Math.max(4, Math.ceil(expectedOrders / 7));

  const prepSuggestions = [
    `Pre-stage ${Math.round(expectedOrders * 0.42)} packaging boxes 20 min before ${base.peak}.`,
    expectedSquadShare >= 65
      ? `Expect heavy 3–5 member squad batches — group label tags by Pickup Hub to cut handoff time ~35%.`
      : `Solo & duo orders dominate this window — prioritize express 8-min prep items.`,
    input.weather === 'Rainy'
      ? `Rain surge (+24% simulated lift): boost hot bowls, rolls & coffee stock and keep extra thermal liners ready.`
      : eventBoost > 0
      ? `Event preorder wave detected (+${eventBoost} est. orders): assign a dedicated CampusSync batch runner.`
      : `Standard campus cadence: maintain normal kitchen staffing with 15% buffer on top-3 SKUs.`,
  ];

  const topCategories = [
    { name: input.category === 'All' ? 'Bowls & Thali' : input.category, share: 31 },
    { name: 'Wraps & Rolls', share: 24 },
    { name: 'Biryani', share: 19 },
    { name: 'South Indian', share: 15 },
    { name: 'Beverages & Healthy', share: 11 },
  ];

  return {
    expectedOrders,
    expectedSquadShare,
    peakWindow: base.peak,
    confidenceLabel: 'Simulated forecast • Historical demo model',
    topCategories,
    prepSuggestions,
    revenueEstimate,
    riderBatchCount,
    isSimulated: true,
  };
}
