import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatDateDMY } from '../utils/dateFormatter';
import { triggerSvgDownload, generateTransactionSvg } from '../utils/svgGenerator';
import {
  Search,
  Download,
  FileCode,
  ChevronLeft,
  ChevronRight,
  Eye,
  Calendar,
  Filter,
  RotateCcw
} from 'lucide-react';

export const TransactionPage = () => {
  const navigate = useNavigate();
  const { transactions, showToast } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [projectFilter, setProjectFilter] = useState('All');
  const [methodFilter, setMethodFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const paymentMethods = ["GPay", "Paytm", "PhonePe", "UPI", "Credit Card", "Debit Card", "NetBanking"];

  // Extract unique projects for filter dropdown
  const uniqueProjects = Array.from(
    new Set(transactions.map(t => t.projectName).filter(Boolean))
  );

  const filteredTransactions = transactions.filter(t => {
    // Search filter (Txn ID, Donor Name, Project Name)
    const term = searchTerm.toLowerCase();
    const matchesSearch = (t.id || '').toLowerCase().includes(term) ||
                          (t.userName || '').toLowerCase().includes(term) ||
                          (t.projectName || '').toLowerCase().includes(term);

    // Project Wise filter
    const matchesProject = projectFilter === 'All' || t.projectName === projectFilter;

    // Payment Mode filter
    const matchesMethod = methodFilter === 'All' || t.paymentMethod === methodFilter;

    // From Date & To Date filter
    let matchesDate = true;
    if (t.transactionDate) {
      const txnDateStr = t.transactionDate.split(' ')[0]; // format YYYY-MM-DD
      if (fromDate && txnDateStr < fromDate) matchesDate = false;
      if (toDate && txnDateStr > toDate) matchesDate = false;
    }

    return matchesSearch && matchesProject && matchesMethod && matchesDate;
  });

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage) || 1;
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleResetFilters = () => {
    setSearchTerm('');
    setFromDate('');
    setToDate('');
    setProjectFilter('All');
    setMethodFilter('All');
    setCurrentPage(1);
  };

  const handleExportCSV = () => {
    const headers = ["Txn ID,Donor Name,Project Name,Amount,Payment Mode,Date,Status\n"];
    const rows = filteredTransactions.map(t =>
      `"${t.id}","${t.userName}","${t.projectName}",${t.amount},"${t.paymentMethod}","${t.transactionDate}","${t.paymentStatus}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Donation_Transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 pb-12 w-full">
      {/* Page Title & Export */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Donation Transactions
          </h2>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Download className="w-4 h-4 text-[#FDB515]" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filter Bar (Aligned in requested order: From Date, To Date, Project Wise, Payment Mode) */}
      <div className="brand-card p-5 space-y-4 w-full">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#E63946]" />
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">Filter Transactions</h3>
          </div>
          {(searchTerm || fromDate || toDate || projectFilter !== 'All' || methodFilter !== 'All') && (
            <button
              onClick={handleResetFilters}
              className="text-xs font-bold text-[#E63946] hover:underline flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs font-medium w-full">
          
          {/* 1. From Date */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#E63946]" /> From Date
            </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => {
                setFromDate(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:border-[#E63946] outline-none text-slate-800"
            />
          </div>

          {/* 2. To Date */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#E63946]" /> To Date
            </label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => {
                setToDate(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:border-[#E63946] outline-none text-slate-800"
            />
          </div>

          {/* 3. Project Wise */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Project Wise</label>
            <select
              value={projectFilter}
              onChange={(e) => {
                setProjectFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:border-[#E63946] outline-none text-slate-800"
            >
              <option value="All">All Projects</option>
              {uniqueProjects.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* 4. Payment Mode */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Payment Mode</label>
            <select
              value={methodFilter}
              onChange={(e) => {
                setMethodFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:border-[#E63946] outline-none text-slate-800"
            >
              <option value="All">All Payment Modes</option>
              {paymentMethods.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

         
        </div>
      </div>

      {/* Data Table */}
      <div className="brand-card overflow-hidden w-full">
        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[950px] text-left border-collapse">
            <thead>
              <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4 rounded-l-xl text-center w-16 whitespace-nowrap">S.NO</th>
                <th className="py-3.5 px-4 text-left whitespace-nowrap">TRANSACTION ID</th>
                <th className="py-3.5 px-4 text-left whitespace-nowrap">DONOR NAME</th>
                <th className="py-3.5 px-4 text-left whitespace-nowrap">PROJECT NAME</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">AMOUNT (₹)</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">PAYMENT MODE</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">DATE & TIME</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">STATUS</th>
                <th className="py-3.5 px-4 text-right rounded-r-xl whitespace-nowrap">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm font-medium">
              {paginatedTransactions.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-500">
                    No transaction records found matching the filter criteria.
                  </td>
                </tr>
              ) : (
                paginatedTransactions.map((txn, index) => {
                  const slNo = (currentPage - 1) * itemsPerPage + index + 1;
                  return (
                    <tr key={txn.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 text-center align-middle font-mono font-bold text-slate-500 whitespace-nowrap">{slNo}</td>
                      <td className="py-3.5 px-4 text-left align-middle font-mono font-bold text-slate-900 whitespace-nowrap">{txn.id}</td>
                    <td className="py-3.5 px-4 text-left align-middle font-bold text-slate-900 whitespace-nowrap">{txn.userName}</td>
                    <td className="py-3.5 px-4 text-left align-middle whitespace-nowrap">
                      <div className="font-semibold text-slate-800">{txn.projectName}</div>
                    </td>
                    <td className="py-3.5 px-4 text-right align-middle font-black text-emerald-600 text-base">
                      ₹{txn.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-center align-middle font-semibold text-slate-700">
                      <span className="bg-slate-100 px-2.5 py-1 rounded-lg text-xs font-bold inline-block">
                        {txn.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center align-middle text-slate-500 font-medium text-xs whitespace-nowrap">
                      {formatDateDMY(txn.transactionDate)}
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
                          title="View Receipt"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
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
