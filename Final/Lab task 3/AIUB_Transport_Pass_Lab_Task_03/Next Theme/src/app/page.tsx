import Link from "next/link";
import { ArrowRight, BusFront } from "lucide-react";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">American International University-Bangladesh</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Student Services Portal</h1>
        <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">Welcome to the AIUB student portal. Choose a service to continue.</p>
        <Link href="/transport" className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5 transition hover:border-blue-300 hover:bg-blue-100">
          <span className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white"><BusFront size={24} /></span>
            <span>
              <span className="block font-bold text-slate-900">Monthly Transport Pass</span>
              <span className="mt-1 block text-sm text-slate-600">Apply for your student bus pass</span>
            </span>
          </span>
          <ArrowRight className="shrink-0 text-blue-700" size={20} />
        </Link>
      </section>
    </main>
  );
}
