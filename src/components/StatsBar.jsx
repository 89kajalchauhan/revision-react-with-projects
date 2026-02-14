import React from "react";

export function StatsBar() {
  const stats = [
    { label: "Years of academic experience", value: "10+", detail: "across core faculty" },
    { label: "Average batch size", value: "14", detail: "students per live cohort" },
    { label: "Parent satisfaction", value: "94%", detail: "would recommend to a friend" }
  ];

  return (
    <section id="outcomes" className="border-y border-slate-200 bg-white">
      <div className="page-container py-6 sm:py-7">
        <div className="grid gap-4 text-xs sm:grid-cols-3 sm:text-sm">
          {stats.map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              <div className="rounded-full bg-brand-50 px-3 py-2 text-brand-700">
                <p className="text-base font-semibold sm:text-lg">{item.value}</p>
              </div>
              <div>
                <p className="font-medium text-slate-900">{item.label}</p>
                <p className="mt-0.5 text-slate-600">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


