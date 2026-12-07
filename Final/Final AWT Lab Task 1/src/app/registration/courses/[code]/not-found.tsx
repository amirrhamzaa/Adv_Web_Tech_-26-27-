
import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h2>Course Not Found</h2>
      <p>The requested course does not exist.</p>

      <Link href="/registration/courses">
        Back to Courses
      </Link>
    </div>
  );
}
