import React from "react";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="page-container flex items-center justify-between py-3 sm:py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-sm font-semibold text-white">
            NL
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Northbridge Learning</p>
            <p className="text-xs text-slate-500">Courses for school & early college learners</p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-slate-600 sm:flex">
          <a href="#programs" className="hover:text-slate-900">
            Programs
          </a>
          <a href="#outcomes" className="hover:text-slate-900">
            Outcomes
          </a>
          <a href="#testimonials" className="hover:text-slate-900">
            Families
          </a>
          <a href="#support" className="hover:text-slate-900">
            Support
          </a>
          <a href="#policies" className="hover:text-slate-900">
            Policies
          </a>
        </nav>
        <a
          href="#enquiry"
          className="hidden rounded-full bg-brand-600 px-4 py-2 text-xs font-medium text-white shadow-subtle hover:bg-brand-700 sm:inline-flex"
        >
          Speak to an advisor
        </a>
      </div>
    </header>
  );
}


