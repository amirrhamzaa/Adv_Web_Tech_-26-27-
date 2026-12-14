
import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Hero Banner */}
        <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-10 text-white">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            AIUB Tech Fest 2026
          </h1>

          <p className="mb-6 text-lg text-blue-100">
            Explore technology, innovation and creativity.
            Join exciting events and showcase your skills!
          </p>

          <Link
            href="/techfest/register"
            className="inline-block rounded-lg bg-white px-6 py-3 font-bold text-blue-700 hover:bg-blue-100"
          >
            Register Now
          </Link>
        </section>

        {/* Statistics */}
        <section className="my-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-blue-600">6</h2>
            <p className="mt-2 text-gray-600">Total Events</p>
          </div>

          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-blue-600">560</h2>
            <p className="mt-2 text-gray-600">Total Seats</p>
          </div>

          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-blue-600">456</h2>
            <p className="mt-2 text-gray-600">Booked Seats</p>
          </div>
        </section>

        {/* Featured Events */}
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Featured Events
            </h2>

            <Link
              href="/techfest/events"
              className="font-semibold text-blue-600 hover:text-blue-800"
            >
              View All Events →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.slice(0, 3).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
