
"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS } from "../data";
import type { Course } from "../data";

function CourseRow({ course, onTake }: {
  course: Course;
  onTake: (code: string) => void;
}) {
  return (
    <div>
      <p>{course.code} - {course.name}</p>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.join(", ") || "None"}</p>
      <p>
        Seats: {course.enrolled}/{MAX_SEATS}
        {course.enrolled >= MAX_SEATS
          ? " - FULL"
          : ` - ${MAX_SEATS - course.enrolled} seats left`}
      </p>
      <button onClick={() => onTake(course.code)}>
        Take
      </button>
      <hr />
    </div>
  );
}

function RegisteredList({ courses, onDrop, totalCredits }: {
  courses: Course[];
  onDrop: (code: string) => void;
  totalCredits: number;
}) {
  return (
    <div>
      <h3>Registered Courses</h3>
      <p>Total Credits: {totalCredits}/{MAX_CREDITS}</p>

      {courses.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        courses.map((course) => (
          <p key={course.code}>
            {course.code} - {course.name} ({course.credits} credits)
            <button onClick={() => onDrop(course.code)}>Drop</button>
          </p>
        ))
      )}
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState(initialCourses);
  const [registered, setRegistered] = useState<string[]>([]);
  const [message, setMessage] = useState<{
    text: string;
    success: boolean;
  } | null>(null);

  const totalCredits = registered.reduce((total, code) => {
    const course = courses.find((c) => c.code === code);
    return total + (course?.credits || 0);
  }, 0);

  function takeCourse(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    if (registered.includes(code)) {
      setMessage({
        text: `You have already taken ${code}.`,
        success: false
      });
      return;
    }

    const eligible = course.prereq.every(
      (p) => student.completed.includes(p)
    );

    const missing = course.prereq.find(
      (p) => !student.completed.includes(p)
    );

    if (!eligible) {
      setMessage({
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
        success: false
      });
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
        success: false
      });
      return;
    }

    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        success: false
      });
      return;
    }

    setRegistered([...registered, code]);

    setCourses(courses.map((c) =>
      c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c
    ));

    setMessage({
      text: `${code} registered successfully.`,
      success: true
    });
  }

  function dropCourse(code: string) {
    setRegistered(registered.filter((c) => c !== code));

    setCourses(courses.map((c) =>
      c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c
    ));

    setMessage({
      text: `${code} dropped successfully.`,
      success: true
    });
  }

  const registeredCourses = courses.filter((c) =>
    registered.includes(c.code)
  );

  return (
    <div>
      <h2>Course Registration</h2>

      <p>Student: {student.name}</p>
      <p>Student ID: {student.id}</p>
      <p>Completed Courses: {student.completed.join(", ")}</p>
      <p>Total Credits: {totalCredits}/{MAX_CREDITS}</p>

      {message && (
        <p className={`registration-message ${
          message.success ? "registration-success" : "registration-error"
        }`}>
          {message.text}
        </p>
      )}

      <h3>Available Courses</h3>

      {courses.map((course) => (
        <CourseRow
          key={course.code}
          course={course}
          onTake={takeCourse}
        />
      ))}

      <RegisteredList
        courses={registeredCourses}
        onDrop={dropCourse}
        totalCredits={totalCredits}
      />
    </div>
  );
}
