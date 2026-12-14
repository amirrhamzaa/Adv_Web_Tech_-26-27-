
type SeatsBarProps = {
  booked: number;
  seats: number;
};

export default function SeatsBar({
  booked,
  seats,
}: SeatsBarProps) {
  const percentage = (booked / seats) * 100;
  const isFull = booked >= seats;

  return (
    <div className="mt-4">
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-gray-600">Seats Booked</span>
        <span className="font-semibold text-gray-800">
          {booked}/{seats}
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={`h-full rounded-full ${isFull ? "bg-red-500" : "bg-blue-500"}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
}
