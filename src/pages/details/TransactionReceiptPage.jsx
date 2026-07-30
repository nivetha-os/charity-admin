import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/imageFallback';
import { formatDateDMY } from '../../utils/dateFormatter';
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
    <div className="w-full space-y-6 pb-12">
      {/* Top Header Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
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

      {/* Printable Full Page Paper Card */}
      <div className="w-full brand-card p-6 sm:p-10 bg-white border-2 border-slate-200 shadow-md rounded-3xl space-y-8">
        {/* Header Branding */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b-2 border-slate-200 pb-6 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 p-2 shadow-xs border border-slate-200 flex items-center justify-center shrink-0">
              <img
                src="/logo.png"
                alt="Logo"
                className="w-full h-full object-contain"
                onError={(e) => handleImageError(e, 'logo')}
              />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 leading-tight">Anbu Suzh Ulagu Charitable Trust</h2>
              <p className="text-xs font-bold text-[#E63946]">Registered NPO • 80G Tax-Exempt Certificate Holder</p>
              <p className="text-xs text-slate-500 font-medium">No. 12, Main Road, Anna Nagar, Chennai & Madurai, Tamil Nadu, India</p>
            </div>
          </div>
          <div className="text-left sm:text-right bg-slate-50 p-3 sm:p-0 rounded-xl sm:bg-transparent w-full sm:w-auto">
            <span className="text-xs font-extrabold text-slate-400 block uppercase tracking-wider">Official Receipt Reference</span>
            <span className="font-mono text-base font-black text-[#0F4C81]">{transaction.receiptNumber || transaction.receiptNo || transaction.id}</span>
          </div>
        </div>

        {/* Amount Hero Banner */}
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block">Donation Amount Paid</span>
            <span className="text-3xl sm:text-4xl font-black text-emerald-600">₹{transaction.amount?.toLocaleString('en-IN')}</span>
          </div>
          <span className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full font-extrabold text-xs flex items-center gap-2 border border-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {transaction.paymentStatus}
          </span>
        </div>

        {/* Receipt Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-xs font-semibold text-slate-700">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Donor Name</span>
            <span className="text-base font-bold text-slate-900 block">{transaction.userName}</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Transaction Date</span>
            <span className="text-base font-bold text-slate-900 block">{formatDateDMY(transaction.transactionDate || transaction.date)}</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Charity Cause / Project</span>
            <span className="text-base font-bold text-[#0F4C81] block">{transaction.projectName}</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Payment Gateway Method</span>
            <span className="text-base font-bold text-slate-900 block">{transaction.paymentMethod}</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Beneficiary Name</span>
            <span className="text-base font-bold text-slate-900 block">{transaction.beneficiaryName || 'Community Welfare'}</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">80G Tax Exemption Status</span>
            <span className="text-base font-bold text-emerald-700 block">Eligible (Section 80G)</span>
          </div>
        </div>

        {/* Tax Exemption Footer Notice */}
        <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
          <ShieldCheck className="w-5 h-5 text-[#B38E36] shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <h4 className="font-extrabold text-slate-900">Section 80G Income Tax Exemption</h4>
            <p className="leading-relaxed">
              This receipt is an official tax-deductible document issued under Section 80G of the Income Tax Act.
              Donations to <strong>Anbu Suzh Ulagu Charitable Trust</strong> are 50% tax exempt.
            </p>
          </div>
        </div>

        {/* Signature & Seal Footer */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono gap-4">
          <span>Authorized Seal: Anbu Suzh Ulagu Administrative Board</span>
          <span>Computer Generated Official Receipt</span>
        </div>
      </div>
    </div>
  );
};
