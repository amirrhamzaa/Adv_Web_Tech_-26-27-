export type PassApplication = {
  fullName: string;
  studentId: string;
  route: string;
  pickupSlot: string;
  months: number;
  totalFee: number;
};

type PassCardProps = {
  application: PassApplication;
  onApplyAgain: () => void;
};

export default function PassCard({ application, onApplyAgain }: PassCardProps) {
  return (
    <section className="mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-xl shadow-slate-200/60">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-8 text-white sm:px-9">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl" aria-hidden="true">✓</span>
          <div>
            <p className="text-sm font-medium text-emerald-50">Application submitted</p>
            <h2 className="text-2xl font-bold tracking-tight">Your transport pass is ready</h2>
          </div>
        </div>
        <p className="mt-4 max-w-lg text-sm leading-6 text-emerald-50">
          Your monthly transport pass application has been received. Keep these details for your records.
        </p>
      </div>

      <div className="p-6 sm:p-9">
        <div className="grid gap-5 sm:grid-cols-2">
          <Detail label="Student name" value={application.fullName} />
          <Detail label="Student ID" value={application.studentId} />
          <Detail label="Bus route" value={application.route} />
          <Detail label="Pickup slot" value={application.pickupSlot} />
          <Detail label="Pass duration" value={`${application.months} ${application.months === 1 ? "month" : "months"}`} />
          <Detail label="Pass type" value="Monthly student pass" />
        </div>
        <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <p className="text-sm font-medium text-blue-700">Total fee</p>
          <p className="mt-1 text-3xl font-extrabold tracking-tight text-blue-950">
            {application.totalFee.toLocaleString("en-BD")} Tk
          </p>
          <p className="mt-1 text-xs text-blue-700">1,500 Tk × {application.months} {application.months === 1 ? "month" : "months"}</p>
        </div>
        <button
          type="button"
          onClick={onApplyAgain}
          className="mt-7 w-full rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-4 focus:ring-slate-300"
        >
          Apply again
        </button>
      </div>
    </section>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-slate-100 pb-3">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
      <p className="mt-1 break-words text-base font-semibold text-slate-900">{value}</p>
    </div>
  );
}
