
"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [event, setEvent] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !event) {
      return;
    }

    setSuccess(true);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-10">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-3xl font-bold text-slate-900">
          Event Registration
        </h1>

        <p className="mb-8 text-center text-gray-600">
          Register for AIUB Tech Fest 2026
        </p>

        {success ? (
          <div className="rounded-lg bg-green-100 p-5 text-center text-green-800">
            <h2 className="text-xl font-bold">Registration Successful!</h2>
            <p className="mt-2">Thank you, {name}!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block font-semibold text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-gray-700">
                Select Event
              </label>
              <select
                value={event}
                onChange={(e) => setEvent(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="">Choose an event</option>
                <option value="Hackathon 24h">Hackathon 24h</option>
                <option value="Web Dev Bootcamp">Web Dev Bootcamp</option>
                <option value="AI Project Showcase">AI Project Showcase</option>
                <option value="Competitive Programming">Competitive Programming</option>
                <option value="UI/UX Design Sprint">UI/UX Design Sprint</option>
                <option value="Robotics Demo Day">Robotics Demo Day</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-bold text-white transition hover:bg-blue-700"
            >
              Submit Registration
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
