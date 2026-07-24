import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/imageFallback';
import { ArrowLeft, Printer, CheckCircle2, ShieldCheck } from 'lucide-react';

export const TransactionReceiptPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { transactions } = useApp();

  const transaction = transactions.find(t => t.id === id);

  if (!transaction) {
    return (
      <div className="max-w-3xl mx-auto p-12 text-center brand-card space-y-4">
        <h3 className="text-xl font-bold text-slate-900">Receipt Not Found</h3>
        <p className="text-sm text-slate-500">No transaction matching receipt ID "{id}".</p>
        <Link
          to="/transactions"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#E63946] text-white rounded-xl font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Transactions
        </Link>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Top Header Actions */}
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-3">
          <Link
            to="/transactions"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Official Tax Donation Receipt
            </h2>
            <p className="text-xs font-semibold text-[#0F4C81]">
              Receipt #{transaction.receiptNumber || transaction.id}
            </p>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm shadow-md flex items-center gap-2 transition-all"
        >
          <Printer className="w-4 h-4 text-[#FDB515]" />
          <span>Print Receipt / Save PDF</span>
        </button>
      </div>

      {/* Printable Paper Card */}
      <div className="brand-card p-8 bg-white border-2 border-slate-200 space-y-6">
        {/* Header Branding */}
        <div className="flex items-center justify-between border-b-2 border-slate-200 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 p-1.5 shadow-xs border border-slate-200 flex items-center justify-center">
              <img
                src="/logo.png"
                alt="Logo"
                className="w-full h-full object-contain"
                onError={(e) => handleImageError(e, 'logo')}
              />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 leading-tight">Anbu Suzh Ulagu Charitable Trust</h2>
              <p className="text-xs font-bold text-[#E63946]">Registered NPO • 80G Tax-Exempt Certificate Holder</p>
              <p className="text-[10px] text-slate-400 font-medium">Chennai & Madurai, Tamil Nadu, India</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-slate-400 block uppercase">Receipt Reference</span>
            <span className="font-mono text-sm font-black text-slate-900">{transaction.receiptNumber || transaction.id}</span>
          </div>
        </div>

        {/* Amount Hero */}
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Donation Amount Paid</span>
            <span className="text-3xl font-black text-emerald-600">₹{transaction.amount?.toLocaleString('en-IN')}</span>
          </div>
          <span className="px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-xs flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> {transaction.paymentStatus}
          </span>
        </div>

        {/* Receipt Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-slate-700">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Donor Name</span>
            <span className="text-sm font-bold text-slate-900">{transaction.userName}</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Transaction Date</span>
            <span className="text-sm font-bold text-slate-900">{transaction.date}</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Charity Cause / Project</span>
            <span className="text-sm font-bold text-[#0F4C81]">{transaction.projectName}</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Payment Gateway Method</span>
            <span className="text-sm font-bold text-slate-900">{transaction.paymentMethod}</span>
          </div>
        </div>

        {/* Tax Exemption Footer Notice */}
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/60 flex items-start gap-3 text-xs text-amber-900">
          <ShieldCheck className="w-5 h-5 text-[#B38E36] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            This receipt is an official tax-deductible document issued under Section 80G of the Income Tax Act.
            Thank you for supporting <strong>Anbu Suzh Ulagu</strong> and empowering humanity.
          </p>
        </div>

        <div className="pt-6 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <span>Authorized Seal: Anbu Suzh Ulagu Admin</span>
          <span>Computer Generated Receipt</span>
        </div>
      </div>
    </div>
  );
};
