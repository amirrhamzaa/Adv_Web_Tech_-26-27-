
import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student } from "../../data";

export default async function CourseDetails({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) {
    notFound();
  }

  const missing = course.prereq.filter(
    (p) => !student.completed.includes(p)
  );

  return (
    <div>
      <h2>Course Details</h2>

      <div className="registration-card">
        <h3>{course.name}</h3>
        <p>Course Code: {course.code}</p>
        <p>Credits: {course.credits}</p>
        <p>Prerequisite: {course.prereq.join(", ") || "None"}</p>
        <p>Enrolled Students: {course.enrolled}/40</p>
        <p>Available Seats: {40 - course.enrolled}</p>

        <h3>Eligibility</h3>

        {missing.length === 0 ? (
          <p>You are eligible to take this course.</p>
        ) : (
          <p>
            Not eligible. Missing prerequisite: {missing.join(", ")}
          </p>
        )}
      </div>

      <Link href="/registration/courses">
        Back to Courses
      </Link>
    </div>
  );
}
