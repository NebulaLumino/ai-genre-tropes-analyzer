"use client";

import { useState } from "react";

export default function Home() {
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    targetGenre: "",
    subgenre: "",
    tropesToAvoid: "",
    freshAngleGoal: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setOutput(data.result || "No output received.");
    } catch {
      setOutput("Error generating tropes analysis.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-center" style={{ color: "hsl(120deg, 70%, 55%)" }}>
          🎭 Genre Tropes Analyzer
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Discover which tropes to subvert, embrace, or reinvent for your genre-bending story
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Target Genre</label>
            <select name="targetGenre" value={form.targetGenre} onChange={handleChange} required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500">
              <option value="">Select genre</option>
              {["Fantasy","Science Fiction","Romance","Horror","Thriller","Mystery","Young Adult","Literary Fiction","Historical Fiction","Dystopian","Comedy","Drama"].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Subgenre / Niche</label>
            <input type="text" name="subgenre" value={form.subgenre} onChange={handleChange} required placeholder="e.g., cozy fantasy, space opera, enemies-to-lovers..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 placeholder-gray-500" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Existing Tropes to Avoid</label>
            <textarea name="tropesToAvoid" value={form.tropesToAvoid} onChange={handleChange}
              placeholder="e.g., 'chosen one', 'love triangle', 'damsel in distress', 'overpowered protagonist'..."
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 placeholder-gray-500" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Fresh Angle / Innovation Goal</label>
            <textarea name="freshAngleGoal" value={form.freshAngleGoal} onChange={handleChange}
              placeholder="What new perspective or twist do you want to bring? Who are you writing for?"
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 placeholder-gray-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: "hsl(120deg, 70%, 45%)" }}>
            {loading ? "Analyzing Tropes..." : "Analyze & Generate Tropes Guide"}
          </button>
        </form>

        {output && (
          <div className="mt-8 bg-gray-800/80 border border-gray-700 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(120deg, 70%, 55%)" }}>Tropes Analysis</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm leading-relaxed font-mono">{output}</pre>
          </div>
        )}
      </div>
    </main>
  );
}
