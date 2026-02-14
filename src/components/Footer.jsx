import React from "react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="page-container py-6 text-xs sm:text-sm text-slate-500 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Northbridge Learning. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <a href="#policies" className="hover:text-slate-700">
            Refund Policy
          </a>
          <a href="#policies" className="hover:text-slate-700">
            Privacy Policy
          </a>
          <a href="#policies" className="hover:text-slate-700">
            Terms of Use
          </a>
        </div>
      </div>
    </footer>
  );
}


