
import Link from "next/link";
import { initialCourses } from "../data";

export default function CoursesPage() {
  return (
    <div>
      <h2>Available Courses</h2>
      <p>Total Courses: {initialCourses.length}</p>

      <table className="registration-table">
        <thead>
          <tr>
            <th>Course Code</th>
            <th>Course Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
          </tr>
        </thead>

        <tbody>
          {initialCourses.map((course) => (
            <tr key={course.code}>
              <td>
                <Link
                  href={`/registration/courses/${course.code.replace(" ", "-")}`}
                >
                  {course.code}
                </Link>
              </td>
              <td>{course.name}</td>
              <td>{course.credits}</td>
              <td>{course.prereq.join(", ") || "None"}</td>
              <td>{course.enrolled}/40</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
