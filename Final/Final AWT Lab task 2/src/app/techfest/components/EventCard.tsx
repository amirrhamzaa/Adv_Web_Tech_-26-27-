
import Link from "next/link";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type Event = {
  id: number;
  title: string;
  category: string;
  date: string;
  venue: string;
  seats: number;
  booked: number;
};

export default function EventCard({ event }: { event: Event }) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow transition hover:shadow-xl">
      <div className="mb-4">
        <CategoryBadge category={event.category} />
      </div>

      <h2 className="mb-3 text-xl font-bold text-slate-900">
        {event.title}
      </h2>

      <p className="mb-2 text-sm text-gray-600">
        📅 {event.date}
      </p>

      <p className="text-sm text-gray-600">
        📍 {event.venue}
      </p>

      <SeatsBar booked={event.booked} seats={event.seats} />

      {isFull ? (
        <button
          disabled
          className="mt-5 w-full cursor-not-allowed rounded-lg bg-gray-300 px-4 py-2 font-semibold text-gray-600"
        >
          Sold out
        </button>
      ) : (
        <Link
          href={`/techfest/register?event=${event.id}`}
          className="mt-5 block w-full rounded-lg bg-blue-600 px-4 py-2 text-center font-semibold text-white hover:bg-blue-700"
        >
          Book Now
        </Link>
      )}
    </div>
  );
}
