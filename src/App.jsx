import React, { useState } from "react";
import { Header } from "./components/Header.jsx";
import { Hero } from "./components/Hero.jsx";
import { StatsBar } from "./components/StatsBar.jsx";
import { CourseList } from "./components/CourseList.jsx";
import { CourseDetail } from "./components/CourseDetail.jsx";
import { EnrollmentForm } from "./components/EnrollmentForm.jsx";
import { Footer } from "./components/Footer.jsx";
import { testimonials, faqs } from "./data.js";

function App() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header />

      <main className="flex-1">
        <Hero />
        <StatsBar />

        <CourseList onSelectCourse={setSelectedCourse} />
        <CourseDetail course={selectedCourse} />

        {/* Testimonials / families section */}
        <section id="testimonials" className="section bg-white">
          <div className="page-container">
            <p className="section-heading">What families say</p>
            <h2 className="section-title">Parents and students on learning with us.</h2>
            <p className="section-description">
              Feedback from recent cohorts helps us keep courses grounded, calm, and outcome-focused—for both learners
              and parents.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {testimonials.map((item) => (
                <article key={item.name} className="card p-4 sm:p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-slate-700">“{item.quote}”</p>
                    <p className="mt-3 text-xs font-medium text-slate-900">{item.name}</p>
                    <p className="text-[11px] text-slate-500">{item.role}</p>
                  </div>
                  <p className="mt-3 text-[11px] text-amber-600" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Support / FAQ section */}
        <section id="support" className="section bg-slate-50/80 border-y border-slate-200">
          <div className="page-container grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div>
              <p className="section-heading">Support for families</p>
              <h2 className="section-title">Clear communication before and during each course.</h2>
              <p className="section-description">
                We aim to keep both learners and parents informed—right from the first enquiry to ongoing progress
                updates during the program.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li>· Dedicated academic advisor for queries about batches, fees, and fit.</li>
                <li>· Written summaries of key policies before confirming enrollment.</li>
                <li>· Regular progress updates across longer-duration programs.</li>
              </ul>
            </div>
            <div>
              <div className="card p-4 sm:p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Common questions</h3>
                <div className="mt-3 space-y-3 text-sm text-slate-700">
                  {faqs.map((item) => (
                    <details
                      key={item.question}
                      className="group rounded-md border border-slate-200 bg-white px-3 py-2"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-2">
                        <span className="font-medium text-slate-900">{item.question}</span>
                        <span className="text-xs text-slate-500 group-open:hidden">View answer</span>
                        <span className="text-xs text-slate-500 hidden group-open:inline">Hide answer</span>
                      </summary>
                      <p className="mt-2 text-sm text-slate-700">{item.answer}</p>
                    </details>
                  ))}
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  If you have a specific situation, please mention it in the enquiry form so our team can respond with
                  relevant details.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Enrollment enquiry section */}
        <EnrollmentForm selectedCourse={selectedCourse} />

        {/* Policies anchor (brief summary for now) */}
        <section id="policies" className="section bg-slate-50">
          <div className="page-container">
            <p className="section-heading">Policies & transparency</p>
            <h2 className="section-title">Simple, clear terms for families.</h2>
            <p className="section-description">
              Before confirming any enrollment, we share written details of fees, schedules, trial classes, and refund
              terms. If anything is unclear, our advisors will gladly walk you through it.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
