import React, { useState } from "react";
import { StatusMessage } from "./StatusMessage.jsx";

const initialForm = {
  parentName: "",
  studentName: "",
  grade: "",
  phone: "",
  email: "",
  preferredCourse: "",
  notes: ""
};

export function EnrollmentForm({ selectedCourse }) {
  const [form, setForm] = useState(() => ({
    ...initialForm,
    preferredCourse: selectedCourse?.title ?? ""
  }));
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(null);

    if (!form.parentName || !form.studentName || !form.grade || !form.phone || !form.email) {
      setStatus({
        type: "error",
        title: "Please complete the required fields.",
        message: "Fields marked with * help us respond with accurate course and batch suggestions."
      });
      return;
    }

    setStatus({
      type: "success",
      title: "Enquiry submitted successfully.",
      message:
        "An academic advisor will review your details and reach out within one working day with suitable options."
    });

    setForm((prev) => ({
      ...initialForm,
      preferredCourse: selectedCourse?.title ?? prev.preferredCourse
    }));
  };

  return (
    <section id="enquiry" className="section bg-white">
      <div className="page-container grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1.2fr)]">
        <div>
          <p className="section-heading">Enrollment & guidance</p>
          <h2 className="section-title">Share a few details, and we&apos;ll suggest the right program.</h2>
          <p className="section-description">
            Instead of pushing one-size-fits-all courses, we first understand your child&apos;s current context and
            goals. Our academic team will respond with batch options, fees, and next steps.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>· No payment is collected on this form.</li>
            <li>· You will receive written information before confirming enrollment.</li>
            <li>· We typically respond within one working day.</li>
          </ul>
        </div>

        <div className="card p-4 sm:p-5">
          <form onSubmit={handleSubmit} noValidate className="space-y-3 text-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Parent / guardian name<span className="text-red-600">*</span>
                </label>
                <input
                  name="parentName"
                  value={form.parentName}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Student name<span className="text-red-600">*</span>
                </label>
                <input
                  name="studentName"
                  value={form.studentName}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Current grade / year<span className="text-red-600">*</span>
                </label>
                <input
                  name="grade"
                  value={form.grade}
                  onChange={handleChange}
                  placeholder="For example: Grade 9"
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Preferred course
                  {selectedCourse && <span className="text-slate-500"> (pre-filled)</span>}
                </label>
                <input
                  name="preferredCourse"
                  value={form.preferredCourse}
                  onChange={handleChange}
                  placeholder="You can leave this blank if unsure"
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Contact number<span className="text-red-600">*</span>
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  type="tel"
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Email address<span className="text-red-600">*</span>
                </label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Briefly describe your goals or concerns
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
              />
              <p className="mt-1 text-[11px] text-slate-500">
                For example: &quot;Improve exam confidence in mathematics&quot; or &quot;Needs structured revision
                for board exams&quot;.
              </p>
            </div>

            <button
              type="submit"
              className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
            >
              Submit enquiry
            </button>

            <StatusMessage
              status={status?.type}
              title={status?.title}
              message={status?.message}
            />
          </form>
        </div>
      </div>
    </section>
  );
}


