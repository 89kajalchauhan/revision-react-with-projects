import React from "react";

export function CourseCard({ course, onSelect }) {
  return (
    <article className="card flex flex-col p-4 sm:p-5">
      <div className="flex-1">
        <h3 className="text-sm sm:text-base font-semibold text-slate-900">{course.title}</h3>
        <p className="mt-1 text-xs font-medium text-brand-700">{course.level}</p>
        <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3">{course.overview}</p>
        <dl className="mt-3 space-y-1 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <dt className="font-medium text-slate-700">Duration</dt>
            <dd>{course.duration}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="font-medium text-slate-700">Format</dt>
            <dd>{course.format}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="font-medium text-slate-700">Instructor</dt>
            <dd>{course.instructor.name}</dd>
          </div>
        </dl>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelect(course)}
          className="inline-flex items-center justify-center rounded-full bg-brand-600 px-4 py-2 text-xs font-medium text-white hover:bg-brand-700"
        >
          View details
        </button>
        <p className="text-[11px] text-slate-500 hidden sm:block">
          Includes syllabus, outcomes, and instructor profile.
        </p>
      </div>
    </article>
  );
}


