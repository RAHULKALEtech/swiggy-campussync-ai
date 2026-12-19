import React, { useState } from 'react';
import { Sparkles, Send, Clock, Plus, Users, Bot, User as UserIcon } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { generateAiFoodGenieReply } from '../../services/aiEngine';
import { AiGenieMessage } from '../../types';
import { DietBadge, SectionHeader } from '../common/UIPrimitives';

const QUICK_PROMPTS = [
  'I have ₹100. Suggest a filling meal.',
  'I have only 20 minutes before my next lecture.',
  'Suggest vegetarian food for my group.',
  'Find food under ₹80 near my campus.',
  'High protein vegan dinner under ₹150',
];

export const AiFoodGenieView: React.FC = () => {
  const { menuItems, restaurants, activeSquad, squads, currentStudent, addItemToSquad } = useApp();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AiGenieMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hi Aarav! I'm CampusSync AI Food Genie. Tell me your budget, class break window, diet, or group size — I'll recommend verified demo meals with prep times and transparent reasons.",
      timestamp: 'Now',
      dataLabel: 'Local Demo Intelligence Engine • Never fabricates live availability',
    },
  ]);

  const ask = (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    const userMsg: AiGenieMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    const reply = generateAiFoodGenieReply(trimmed, menuItems, restaurants);
    setMessages((prev) => [...prev, userMsg, reply]);
    setInput('');
  };

  const targetSquad = activeSquad ?? squads[0];

  return (
    <div className="space-y-5">
      <SectionHeader
        title="AI Food Genie"
        subtitle="Constraint-aware meal recommendations parsing budget, prep time, dietary needs, and group size."
        badge="Local AI Demo Engine"
      />

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((q) => (
          <button
            key={q}
            onClick={() => ask(q)}
            className="rounded-full bg-white border border-charcoal-200 hover:border-swiggy-400 hover:bg-swiggy-50 px-3.5 py-1.5 text-xs font-semibold text-charcoal-700 hover:text-swiggy-700 transition"
          >
            “{q}”
          </button>
        ))}
      </div>

      {/* Chat Container */}
      <div className="card overflow-hidden flex flex-col min-h-[540px] max-h-[70vh]">
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-charcoal-50/40">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'assistant' && (
                <div className="h-9 w-9 rounded-xl gradient-swiggy text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Bot className="h-4 w-4" />
                </div>
              )}

              <div className={`max-w-3xl space-y-3 ${msg.sender === 'user' ? 'items-end flex flex-col' : ''}`}>
                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-charcoal-900 text-white rounded-tr-sm'
                      : 'bg-white border border-charcoal-100 text-charcoal-800 shadow-sm rounded-tl-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.parsedIntent && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.parsedIntent.budget && (
                        <span className="pill-badge bg-emerald-50 text-emerald-700 text-[10px]">
                          Budget ≤ ₹{msg.parsedIntent.budget}
                        </span>
                      )}
                      {msg.parsedIntent.maxMinutes && (
                        <span className="pill-badge bg-sky-50 text-sky-700 text-[10px]">
                          Time ≤ {msg.parsedIntent.maxMinutes} min
                        </span>
                      )}
                      {msg.parsedIntent.dietary && (
                        <span className="pill-badge bg-swiggy-50 text-swiggy-700 text-[10px]">
                          Diet: {msg.parsedIntent.dietary}
                        </span>
                      )}
                      {msg.parsedIntent.groupSize && (
                        <span className="pill-badge bg-indigo-50 text-indigo-700 text-[10px]">
                          Group of {msg.parsedIntent.groupSize}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Structured Recommendation Cards */}
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="grid sm:grid-cols-2 gap-3 w-full">
                    {msg.recommendations.map((rec) => (
                      <div key={rec.item.id} className="bg-white rounded-2xl border border-charcoal-100 p-3.5 shadow-sm flex flex-col justify-between gap-3">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xl bg-charcoal-50 h-9 w-9 rounded-lg flex items-center justify-center">
                                {rec.item.emoji}
                              </span>
                              <div>
                                <p className="text-xs font-extrabold text-charcoal-900 flex items-center gap-1.5">
                                  <DietBadge type={rec.item.dietary} /> {rec.item.name}
                                </p>
                                <p className="text-[11px] text-charcoal-500">{rec.restaurant.name}</p>
                              </div>
                            </div>
                            <span className="pill-badge bg-emerald-50 text-emerald-700 text-[10px] shrink-0">
                              {rec.matchScore}% match
                            </span>
                          </div>
                          <p className="text-[11px] text-charcoal-600 bg-charcoal-50 rounded-lg px-2.5 py-1.5">
                            <strong className="text-charcoal-800">Why:</strong> {rec.reason}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-charcoal-50">
                          <div className="flex items-center gap-3 text-xs">
                            <span className="font-extrabold text-charcoal-900">₹{rec.effectivePrice}</span>
                            <span className="text-charcoal-500 flex items-center gap-1">
                              <Clock className="h-3 w-3" /> ~{rec.estimatedEtaMin}m
                            </span>
                          </div>
                          <button
                            onClick={() =>
                              targetSquad &&
                              addItemToSquad(targetSquad.id, {
                                memberId: currentStudent.id,
                                memberName: currentStudent.name,
                                itemId: rec.item.id,
                                restaurantId: rec.item.restaurantId,
                                itemName: rec.item.name,
                                price: rec.item.price,
                                quantity: 1,
                                dietary: rec.item.dietary,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-swiggy-500 hover:bg-swiggy-600 text-white px-2.5 py-1 text-[11px] font-bold transition"
                          >
                            <Plus className="h-3 w-3" /> Add to Squad
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Group Combo Suggestion */}
                {msg.comboSuggestion && (
                  <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-extrabold text-indigo-900 flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-indigo-600" /> {msg.comboSuggestion.title}
                      </p>
                      <span className="pill-badge bg-emerald-100 text-emerald-700">
                        Save ₹{msg.comboSuggestion.savings}
                      </span>
                    </div>
                    <ul className="text-xs text-indigo-900/90 space-y-0.5 list-disc pl-4">
                      {msg.comboSuggestion.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                    <p className="text-xs font-bold text-indigo-800 pt-1">
                      Est. Group Total: ₹{msg.comboSuggestion.totalPrice} (~₹{msg.comboSuggestion.perPerson}/student)
                    </p>
                  </div>
                )}

                {msg.dataLabel && (
                  <p className="text-[10px] text-charcoal-400 font-medium">
                    {msg.timestamp} • {msg.dataLabel}
                  </p>
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="h-9 w-9 rounded-xl bg-charcoal-800 text-white flex items-center justify-center shrink-0">
                  <UserIcon className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="p-3 sm:p-4 bg-white border-t border-charcoal-100 flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Sparkles className="h-4 w-4 text-swiggy-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Try: "I have ₹100, need something quick and filling before my next lecture"'
              className="input-field pl-10"
            />
          </div>
          <button type="submit" className="btn-primary shrink-0 px-5">
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Ask</span>
          </button>
        </form>
      </div>
    </div>
  );
};
