import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  const { message, type } = toastMessage;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-sky-500 shrink-0" />
  };

  const bgColors = {
    success: "border-emerald-200 bg-emerald-50/90 text-emerald-900",
    warning: "border-amber-200 bg-amber-50/90 text-amber-900",
    info: "border-sky-200 bg-sky-50/90 text-sky-900"
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-bounce-short max-w-md">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl backdrop-blur-md transition-all ${bgColors[type] || bgColors.success}`}>
        {icons[type] || icons.success}
        <span className="text-sm font-medium">{message}</span>
      </div>
    </div>
  );
};
