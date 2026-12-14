
"use client";

import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter(
          (event) => event.category === selectedCategory
        );

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-3 text-3xl font-bold text-slate-900">
          Explore Events
        </h1>

        <p className="mb-8 text-gray-600">
          Discover exciting events at AIUB Tech Fest 2026.
        </p>

        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border px-5 py-2 font-semibold transition ${
                selectedCategory === category
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-blue-600 bg-white text-blue-600 hover:bg-blue-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <p className="py-10 text-center text-gray-500">
            No events found.
          </p>
        )}
      </div>
    </main>
  );
}
