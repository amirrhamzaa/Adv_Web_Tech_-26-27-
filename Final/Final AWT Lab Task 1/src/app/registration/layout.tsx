
import Link from "next/link";
import "./registration.css";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="registration-container">
      <header className="registration-header">
        <h1>AIUB Course Registration</h1>

        <nav>
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/register">Register</Link>
        </nav>
      </header>

      <main className="registration-main">{children}</main>
    </div>
  );
}
