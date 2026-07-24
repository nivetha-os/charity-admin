import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { triggerSvgDownload, generateTransactionSvg } from '../utils/svgGenerator';
import {
  Search,
  Download,
  FileText,
  FileCode,
  ChevronLeft,
  ChevronRight,
  Eye
} from 'lucide-react';

export const TransactionPage = () => {
  const navigate = useNavigate();
  const { transactions, showToast } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [methodFilter, setMethodFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const paymentMethods = ["GPay", "Paytm", "PhonePe", "UPI", "Credit Card", "Debit Card"];

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.projectName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMethod = methodFilter === 'All' || t.paymentMethod === methodFilter;
    const matchesStatus = statusFilter === 'All' || t.paymentStatus === statusFilter;
    return matchesSearch && matchesMethod && matchesStatus;
  });

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage) || 1;
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleExportCSV = () => {
    const headers = ["Txn ID,User Name,Project Name,Campaign Name,Amount,Payment Method,Date,Status\n"];
    const rows = filteredTransactions.map(t =>
      `"${t.id}","${t.userName}","${t.projectName}","${t.campaignName || ''}",${t.amount},"${t.paymentMethod}","${t.transactionDate}","${t.paymentStatus}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Anbu_Transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Title & Export */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Donation Transactions
          </h2>
          <p className="text-sm font-semibold text-slate-500">
            Real-time donation payments processed via mobile app payment gateways.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Download className="w-4 h-4 text-[#FDB515]" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="brand-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search Txn ID, donor, project..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-[#E63946] outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* Payment Method Filter */}
          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#E63946] outline-none text-slate-800"
          >
            <option value="All">All Payment Methods</option>
            {paymentMethods.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#E63946] outline-none text-slate-800"
          >
            <option value="All">All Payment Statuses</option>
            <option value="Success">Success</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
            <option value="Refunded">Refunded</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="brand-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4 rounded-l-xl text-left">TRANSACTION ID</th>
                <th className="py-3.5 px-4 text-left">DONOR NAME</th>
                <th className="py-3.5 px-4 text-left">TARGET PROJECT / CAMPAIGN</th>
                <th className="py-3.5 px-4 text-right">AMOUNT</th>
                <th className="py-3.5 px-4 text-center">METHOD</th>
                <th className="py-3.5 px-4 text-center">DATE & TIME</th>
                <th className="py-3.5 px-4 text-center">STATUS</th>
                <th className="py-3.5 px-4 text-right rounded-r-xl">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm font-medium">
              {paginatedTransactions.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500">
                    No transaction records matching criteria.
                  </td>
                </tr>
              ) : (
                paginatedTransactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 text-left align-middle font-mono font-bold text-slate-900">{txn.id}</td>
                    <td className="py-3.5 px-4 text-left align-middle font-bold text-slate-900">{txn.userName}</td>
                    <td className="py-3.5 px-4 text-left align-middle max-w-xs">
                      <div className="font-semibold text-slate-800 line-clamp-1">{txn.projectName}</div>
                      {txn.campaignName && (
                        <div className="text-[10px] text-slate-400">Drive: {txn.campaignName}</div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right align-middle font-black text-slate-900">
                      ₹{txn.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-center align-middle font-semibold text-slate-700">
                      <span className="bg-slate-100 px-2.5 py-0.5 rounded text-[11px] inline-block">
                        {txn.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center align-middle text-slate-500 font-medium">
                      {txn.transactionDate}
                    </td>
                    <td className="py-3.5 px-4 text-center align-middle">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-block ${
                        txn.paymentStatus === 'Success' ? 'bg-emerald-100 text-emerald-700' :
                        txn.paymentStatus === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {txn.paymentStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right align-middle">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            const svgStr = generateTransactionSvg({
                              id: txn.id,
                              donorName: txn.userName || txn.donorName,
                              targetTitle: txn.projectName || txn.targetTitle,
                              amount: txn.amount,
                              method: txn.paymentMethod || txn.method,
                              date: txn.transactionDate?.split(' ')[0] || txn.date,
                              time: txn.transactionDate?.split(' ')[1] || txn.time,
                              status: txn.paymentStatus || txn.status
                            });
                            triggerSvgDownload(`transaction-${txn.id}.svg`, svgStr);
                            if (showToast) showToast(`Downloaded SVG Voucher for ${txn.id}!`, 'success');
                          }}
                          className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 text-[#B38E36] font-bold rounded-lg transition-all flex items-center gap-1 text-xs"
                          title="Download Official Transaction SVG Voucher"
                        >
                          <FileCode className="w-3.5 h-3.5 text-[#B38E36]" />
                          <span>SVG</span>
                        </button>

                        <button
                          onClick={() => navigate(`/transactions/${txn.id}`)}
                          className="p-1.5 bg-slate-100 hover:bg-[#0F4C81] text-slate-700 hover:text-white rounded-lg transition-all"
                          title="view details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {paginatedTransactions.length} of {filteredTransactions.length} transactions</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setCurrentPage(p => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold text-slate-700">Page {currentPage} of {totalPages}</span>
            <button
              onClick={() => {
                setCurrentPage(p => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
