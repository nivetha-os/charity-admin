import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 space-y-5">
      <div className="w-16 h-16 rounded-3xl bg-red-100 text-[#E63946] flex items-center justify-center shadow-lg">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">404 - Page Not Found</h1>
        <p className="text-sm font-semibold text-slate-500 max-w-md mx-auto mt-2">
          The route page or URL you requested does not exist or has been moved.
        </p>
      </div>
      <Link
        to="/dashboard"
        className="px-6 py-3 bg-[#E63946] hover:bg-[#d62839] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#E63946]/20 flex items-center gap-2 transition-all"
      >
        <Home className="w-4 h-4" />
        <span>Return to Dashboard</span>
      </Link>
    </div>
  );
};
