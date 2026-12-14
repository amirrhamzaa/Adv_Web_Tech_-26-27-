
import Link from "next/link";

export default function TechFestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <nav className="bg-slate-900 px-6 py-4 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/techfest" className="text-2xl font-bold">
            AIUB Tech Fest 2026
          </Link>

          <div className="flex gap-6">
            <Link href="/techfest" className="hover:text-sky-400">
              Home
            </Link>
            <Link href="/techfest/events" className="hover:text-sky-400">
              Events
            </Link>
            <Link href="/techfest/register" className="hover:text-sky-400">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {children}
    </>
  );
}
