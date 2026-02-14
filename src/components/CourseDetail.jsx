import React from "react";

export function CourseDetail({ course }) {
  if (!course) {
    return (
      <section className="section border-t border-slate-200 bg-slate-50/60">
        <div className="page-container">
          <p className="section-heading">Course overview</p>
          <h2 className="section-title">Select a course to view full details.</h2>
          <p className="section-description">
            Choose any program from the list above to see its detailed syllabus, expected learning outcomes, and
            information about the faculty leading the course.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="course-detail" className="section border-t border-slate-200 bg-slate-50/60">
      <div className="page-container grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
        <div>
          <p className="section-heading">Course overview</p>
          <h2 className="section-title">{course.title}</h2>
          <p className="mt-2 text-sm font-medium text-brand-700">
            {course.level} · {course.duration}
          </p>
          <p className="mt-3 text-sm text-slate-700">{course.overview}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="card p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">What learners gain</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {course.outcomes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Course format</h3>
              <p className="mt-2 text-sm text-slate-700">{course.format}</p>
              <dl className="mt-3 space-y-1 text-sm text-slate-600">
                <div className="flex gap-2">
                  <dt className="font-medium text-slate-700">Duration</dt>
                  <dd>{course.duration}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-medium text-slate-700">Recommended for</dt>
                  <dd>{course.level} learners and motivated beginners.</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-slate-900">Structured syllabus</h3>
            <p className="mt-1 text-sm text-slate-600">
              The syllabus is divided into clear modules with specific focus areas so that learners and parents know
              exactly what will be covered each week.
            </p>
            <div className="mt-4 space-y-3">
              {course.syllabus.map((module) => (
                <details
                  key={module.title}
                  className="group rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2">
                    <span className="font-medium text-slate-900">{module.title}</span>
                    <span className="text-xs text-slate-500 group-open:hidden">View topics</span>
                    <span className="text-xs text-slate-500 hidden group-open:inline">Hide topics</span>
                  </summary>
                  <ul className="mt-2 list-disc space-y-1 pl-4">
                    {module.items.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Faculty profile</h3>
            <p className="mt-3 text-sm font-medium text-slate-900">{course.instructor.name}</p>
            <p className="mt-1 text-xs font-medium text-brand-700">{course.instructor.role}</p>
            <p className="mt-2 text-sm text-slate-700">{course.instructor.credentials}</p>
            <p className="mt-2 text-xs text-slate-500">Experience: {course.instructor.experience}</p>
            <p className="mt-3 rounded-md bg-slate-50 px-3 py-2 text-xs text-slate-600">
              In every cohort, the same core faculty stays with learners for the full duration of the program.
            </p>
          </div>
          <div className="card p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Typical week in this course
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
              <li>· 2–3 live classes with focused practice</li>
              <li>· Short, structured home assignments</li>
              <li>· Doubt-clearing slots and support channels</li>
              <li>· Monthly progress update for families</li>
            </ul>
          </div>
          <a
            href="#enquiry"
            className="block rounded-lg border border-brand-200 bg-brand-50 px-4 py-3 text-sm font-medium text-brand-800 hover:border-brand-300"
          >
            Share your child&apos;s details and we&apos;ll confirm the next available batch for this program.
          </a>
        </aside>
      </div>
    </section>
  );
}


