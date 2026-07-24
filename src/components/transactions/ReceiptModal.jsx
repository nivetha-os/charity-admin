import React from 'react';
import { handleImageError } from '../../utils/imageFallback';
import {
  X,
  Printer,
  Download,
  CheckCircle2,
  Heart,
  ShieldCheck
} from 'lucide-react';

export const ReceiptModal = ({ transaction, onClose }) => {
  if (!transaction) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-6 shadow-2xl border border-slate-100 animate-in fade-in">
        
        {/* Modal Top Actions */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 print:hidden">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Official Donation Receipt
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm hover:bg-slate-800"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Receipt</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Paper */}
        <div className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-200 space-y-6 relative overflow-hidden">
          {/* Header Branding */}
          <div className="flex items-center justify-between border-b-2 border-slate-200 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white p-1 shadow-xs border border-slate-200 flex items-center justify-center">
                <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" onError={(e) => handleImageError(e, 'logo')} />
              </div>

              <div>
                <h2 className="text-base font-black text-slate-900 leading-tight">Anbu Suzh Ulagu</h2>
                <p className="text-[10px] font-bold text-[#E63946]">Registered NPO • 80G Tax Exempt</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-400 block uppercase">Receipt No</span>
              <span className="font-mono text-xs font-black text-slate-900">{transaction.receiptNo || `REC-2026-${transaction.id}`}</span>
            </div>
          </div>

          {/* Amount Box */}
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-between text-emerald-950">
            <div>
              <p className="text-[10px] font-extrabold uppercase text-emerald-700">Amount Received</p>
              <p className="text-2xl font-black text-emerald-700 mt-0.5">₹{transaction.amount.toLocaleString('en-IN')}</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-extrabold bg-emerald-500 text-white px-3 py-1 rounded-full shadow-xs">
              <CheckCircle2 className="w-4 h-4" />
              <span>{transaction.paymentStatus}</span>
            </div>
          </div>

          {/* Receipt Fields Table */}
          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">Donor Name:</span>
              <span className="font-bold text-slate-900">{transaction.userName}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">Transaction ID:</span>
              <span className="font-mono font-bold text-slate-900">{transaction.id}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">Project / Cause:</span>
              <span className="font-bold text-slate-900 max-w-xs text-right line-clamp-1">{transaction.projectName}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">Associated Campaign:</span>
              <span className="font-bold text-slate-900">{transaction.campaignName || 'N/A'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">Payment Mode:</span>
              <span className="font-bold text-slate-900">{transaction.paymentMethod}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500 font-medium">Transaction Timestamp:</span>
              <span className="font-bold text-slate-900">{transaction.transactionDate}</span>
            </div>
          </div>

          {/* Footer Note */}
          <div className="pt-4 border-t-2 border-slate-200 text-center space-y-1">
            <p className="text-[11px] font-bold text-slate-700">Thank you for letting humanity bloom!</p>
            <p className="text-[9px] text-slate-400">This is a computer generated receipt issued by Anbu Suzh Ulagu Charity Trust.</p>
          </div>
        </div>

      </div>
    </div>
  );
};
