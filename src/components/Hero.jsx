import React from "react";

export function Hero() {
  return (
    <section className="section bg-gradient-to-b from-slate-50 to-slate-100/70">
      <div className="page-container grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center">
        <div>
          <p className="section-heading">Structured learning, clear outcomes</p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900">
            Courses designed for students, with parents in mind.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-xl">
            Northbridge Learning offers carefully designed academic and skills programs for school and early college
            learners. Each course is structured, outcome-focused, and easy to follow—with regular feedback for families.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#programs"
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-5 py-2.5 text-sm font-medium text-white shadow-subtle hover:bg-brand-700"
            >
              View programs
            </a>
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:border-slate-400"
            >
              Talk to an academic advisor
            </a>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-xs sm:text-sm text-slate-600 max-w-md">
            <div className="rounded-lg border border-slate-200 bg-white/70 px-3 py-2.5">
              <dt className="font-semibold text-slate-900">1,200+ learners</dt>
              <dd className="mt-1">have attended foundation and exam programs</dd>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white/70 px-3 py-2.5">
              <dt className="font-semibold text-slate-900">9.3 / 10 rating</dt>
              <dd className="mt-1">average course satisfaction from parents and students</dd>
            </div>
          </dl>
        </div>
        <div className="card p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Snapshot of how we work</p>
          <ul className="mt-3 space-y-3 text-sm text-slate-700">
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
              <span>Small, focused batches with clear weekly plans shared with parents.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
              <span>Regular progress updates and written feedback, not just test scores.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
              <span>Calm, structured teaching focused on understanding—not shortcuts.</span>
            </li>
          </ul>
          <p className="mt-4 rounded-md bg-slate-50 px-3 py-2 text-xs text-slate-600">
            Not sure which course is right? Share your child&apos;s current grade and goals, and we&apos;ll suggest 1–2
            suitable options.
          </p>
        </div>
      </div>
    </section>
  );
}


