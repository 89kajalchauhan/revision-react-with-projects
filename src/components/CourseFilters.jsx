import React from "react";
import { courseCategories } from "../data.js";

export function CourseFilters({ activeCategory, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {courseCategories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            className={`rounded-full border px-3 py-1.5 text-xs sm:text-sm transition ${
              isActive
                ? "border-brand-600 bg-brand-50 text-brand-700"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
            }`}
            onClick={() => onChange(cat.id)}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}


