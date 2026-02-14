import React from "react";

export function StatusMessage({ status, title, message }) {
  if (!status) return null;

  const styles = {
    loading: "border-slate-200 bg-slate-50 text-slate-700",
    empty: "border-slate-200 bg-slate-50 text-slate-600",
    error: "border-red-200 bg-red-50 text-red-800",
    success: "border-emerald-200 bg-emerald-50 text-emerald-800"
  }[status];

  return (
    <div
      className={`mt-3 rounded-lg border px-3 py-2 text-sm ${styles}`}
      role={status === "error" ? "alert" : "status"}
      aria-live="polite"
    >
      {title && <p className="font-medium">{title}</p>}
      {message && <p className="mt-0.5">{message}</p>}
    </div>
  );
}


