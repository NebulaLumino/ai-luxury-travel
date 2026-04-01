"use client";
import { useState } from "react";

export default function LuxuryTravelPage() {
  const [destination, setDestination] = useState("");
  const [style, setStyle] = useState("");
  const [duration, setDuration] = useState("");
  const [travelers, setTravelers] = useState("");
  const [specialTouch, setSpecialTouch] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a luxury travel concierge. Plan an ultra-premium travel experience for:

- Destination: ${destination}
- Travel Style: ${style}
- Trip Duration: ${duration}
- Number of Travelers: ${travelers}
- Special Touch: ${specialTouch}

Provide a detailed luxury travel guide covering:
1. Why ${destination} for Luxury — The most exclusive experiences, privacy, and unparalleled quality
2. Ultra-Luxury Accommodation — Best five-star hotels, private villas, and suites with butler service
3. Fine Dining Experiences — Michelin-starred restaurants, private chef experiences, and exclusive dining
4. Bespoke Experiences — Private tours, helicopter transfers, yacht charters, and exclusive access
5. Spa & Wellness — Top wellness retreats, thermal spas, and rejuvenation experiences
5. VIP Services — Airport VIP transfers, fast-track, luggage service, and travel concierge tips
6. Packing & Style Guide — What to pack for luxury travel, dress codes, and style tips
7. Luxury Shopping Guide — Best boutiques, art galleries, and duty-free recommendations
8. Privacy & Security — How luxury travelers maintain privacy and stay secure abroad
9. Budget Estimate — What luxury actually costs at ${style} level for ${travelers} travelers
10. Exclusive Insider Tips — The things luxury travel advisors know that others don't

Format as clear markdown with headers, bullet points, emojis, specific hotel/restort names, and price ranges.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-neutral-800 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(0, 0%, 85%)" }}>
            ✨ AI Luxury Travel Concierge
          </h1>
          <p className="text-gray-400">Plan an ultra-premium travel experience with the finest hotels, dining, and exclusive access</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800/80 rounded-2xl p-6 space-y-4 shadow-xl mb-8 border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Dream Destination</label>
              <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Maldives, French Riviera, Kyoto, Amalfi Coast" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-neutral-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Luxury Style</label>
              <select value={style} onChange={e => setStyle(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-neutral-400 transition">
                <option value="">Select style</option>
                <option value="Boutique Luxury — Intimate, design-forward properties">Boutique Luxury — Intimate, design-forward</option>
                <option value="Five-Star Resort — World-class chain luxury">Five-Star Resort — World-class chain luxury</option>
                <option value="Private Villa / Estate — Complete privacy and exclusivity">Private Villa / Estate — Complete privacy</option>
                <option value="Superyacht — Luxury on the water">Superyacht — Luxury on the water</option>
                <option value="Safari Lodge — Luxury in the wild">Safari Lodge — Luxury in the wild</option>
                <option value="Ultra-Luxury Train / Cruise">Ultra-Luxury Train / Cruise</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Trip Duration</label>
              <select value={duration} onChange={e => setDuration(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-neutral-400 transition">
                <option value="">Select duration</option>
                <option value="Long Weekend (3-4 days)">Long Weekend (3-4 days)</option>
                <option value="1 week">1 week</option>
                <option value="10-14 days">10-14 days</option>
                <option value="2-3 weeks">2-3 weeks</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Number of Travelers</label>
              <select value={travelers} onChange={e => setTravelers(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-neutral-400 transition">
                <option value="">Select</option>
                <option value="Solo traveler">Solo traveler</option>
                <option value="Couple">Couple</option>
                <option value="Small group (3-5)">Small group (3-5)</option>
                <option value="Extended family (6-10)">Extended family (6-10)</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Special Touch / Occasion</label>
              <input value={specialTouch} onChange={e => setSpecialTouch(e.target.value)} required placeholder="e.g. Honeymoon, milestone birthday, anniversary, wellness retreat, cultural immersion" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-neutral-400 transition" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-gray-900 transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(0, 0%, 60%)" }}>
            {loading ? "✨ Crafting Luxury Experience..." : "🌟 Generate Luxury Travel Plan"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/80 rounded-2xl p-6 shadow-xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(0, 0%, 85%)" }}>Your Luxury Travel Experience</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
