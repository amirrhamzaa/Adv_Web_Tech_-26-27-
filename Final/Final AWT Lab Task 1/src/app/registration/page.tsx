
import Link from "next/link";
import { student, MAX_CREDITS } from "./data";

export default function RegistrationPage() {
  return (
    <div>
      <h2>Welcome to Course Registration</h2>

      <div className="registration-card">
        <h3>Student Information</h3>
        <p>Name: {student.name}</p>
        <p>Student ID: {student.id}</p>
        <p>Completed Courses: {student.completed.join(", ")}</p>
        <p>Maximum Credits: {MAX_CREDITS}</p>
      </div>

      <div className="registration-card">
        <h3>Registration Rules</h3>
        <ul>
          <li>You cannot register for the same course twice.</li>
          <li>You must complete all prerequisites.</li>
          <li>Each course has a maximum of 40 seats.</li>
          <li>You can register for a maximum of 17 credits.</li>
        </ul>
      </div>

      <Link
        href="/registration/register"
        className="registration-button"
      >
        Start Registration
      </Link>
    </div>
  );
}
