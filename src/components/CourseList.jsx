import React, { useEffect, useState } from "react";
import { courses as allCourses } from "../data.js";
import { CourseCard } from "./CourseCard.jsx";
import { CourseFilters } from "./CourseFilters.jsx";
import { StatusMessage } from "./StatusMessage.jsx";

export function CourseList({ onSelectCourse }) {
  const [category, setCategory] = useState("all");
  const [courses, setCourses] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const timer = setTimeout(() => {
      // Simulate loading from an API
      setCourses(allCourses);
      setStatus(allCourses.length === 0 ? "empty" : null);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const filtered =
    category === "all" ? courses : courses.filter((course) => course.category === category);

  return (
    <section id="programs" className="section">
      <div className="page-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-heading">Courses & programs</p>
            <h2 className="section-title">Structured learning paths for school and early college.</h2>
            <p className="section-description">
              Each program is designed with clear weekly plans, measurable outcomes, and regular communication with
              families.
            </p>
          </div>
          <CourseFilters activeCategory={category} onChange={setCategory} />
        </div>

        <StatusMessage
          status={status}
          title={
            status === "loading"
              ? "Loading programs…"
              : status === "empty"
              ? "No programs available at the moment"
              : undefined
          }
          message={
            status === "loading"
              ? "Please wait a moment while we prepare the latest course information."
              : status === "empty"
              ? "We are updating our upcoming batches. Please check back soon or contact our support team."
              : undefined
          }
        />

        {status === null && (
          <>
            {filtered.length === 0 ? (
              <StatusMessage
                status="empty"
                title="No courses in this category yet"
                message="Try viewing all programs or a different category, or reach out to us for more information."
              />
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {filtered.map((course) => (
                  <CourseCard key={course.id} course={course} onSelect={onSelectCourse} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}


