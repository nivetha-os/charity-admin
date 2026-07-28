import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatDateDMY } from '../utils/dateFormatter';
import {
  Search,
  Eye,
  Edit,
  CheckCircle2,
  XCircle,
  Clock,
  PauseCircle,
  PlayCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const RequestPage = () => {
  const navigate = useNavigate();
  const {
    requests,
    categories,
    updateRequestStatus
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredRequests = requests.filter(r => {
    const matchesSearch = (r.applicantName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (r.requestTitle || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (r.mobileNumber || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    const matchesCat = categoryFilter === 'All' || r.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCat;
  });

  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage) || 1;
  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const statusStyles = {
    Completed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Active: 'bg-blue-100 text-blue-800 border-blue-200',
    Hold: 'bg-purple-100 text-purple-800 border-purple-200',
    Pending: 'bg-amber-100 text-amber-800 border-amber-200',
    Reject: 'bg-red-100 text-red-800 border-red-200',
    Rejected: 'bg-red-100 text-red-800 border-red-200',
    Approved: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  };

  return (
    <div className="space-y-6 pb-12 w-full">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Assistance Request Management
          </h2>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="brand-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
        <div className="relative w-full sm:w-80">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search applicant name, title, mobile..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-[#E63946] outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#E63946] outline-none text-slate-800"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Active">Active</option>
            <option value="Hold">Hold</option>
            <option value="Completed">Completed</option>
            <option value="Reject">Reject</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#E63946] outline-none text-slate-800"
          >
            <option value="All">All Categories</option>
            {categories.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="brand-card p-0 overflow-hidden w-full max-w-full">
        <div className="overflow-x-auto w-full max-w-full pb-2">
          <table className="w-full min-w-[1050px] text-left border-collapse">
            <thead>
              <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4 rounded-l-xl text-center whitespace-nowrap w-16">S.NO</th>
                <th className="py-3.5 px-4 text-left whitespace-nowrap">REQUEST ID</th>
                <th className="py-3.5 px-4 text-left whitespace-nowrap">APPLICANT</th>
                <th className="py-3.5 px-4 text-left whitespace-nowrap">CATEGORY & TITLE</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">REQUIRED AMOUNT</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">STATUS</th>
                <th className="py-3.5 px-4 text-right rounded-r-xl whitespace-nowrap">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm font-medium">
              {paginatedRequests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    No requests found matching current filter criteria.
                  </td>
                </tr>
              ) : (
                paginatedRequests.map((req, index) => {
                  const slNo = (currentPage - 1) * itemsPerPage + index + 1;

                  return (
                    <tr key={req.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* 1. S.No */}
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-500 text-center align-middle">{slNo}</td>

                      {/* 2. Request ID & Date */}
                      <td className="py-3.5 px-4 text-left align-middle whitespace-nowrap">
                        <div className="font-mono font-bold text-slate-900">{req.id}</div>
                        <div className="text-[10px] text-slate-400 font-medium">{formatDateDMY(req.submittedDate)}</div>
                      </td>

                    <td className="py-3.5 px-4 text-left align-middle whitespace-nowrap">
                      <div className="font-bold text-slate-900">{req.applicantName}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{req.mobileNumber}</div>
                    </td>

                    <td className="py-3.5 px-4 text-left align-middle whitespace-nowrap">
                      <span className="text-[10px] font-bold text-[#0F4C81] uppercase bg-blue-50 px-2 py-0.5 rounded">
                        {req.category}
                      </span>
                      <div className="font-semibold text-slate-800 mt-1">{req.requestTitle}</div>
                    </td>

                    <td className="py-3.5 px-4 text-right align-middle font-black text-slate-900">
                      ₹{(req.requiredAmount || 0).toLocaleString('en-IN')}
                    </td>

                    {/* Quick Status Mark As Selector */}
                    <td className="py-3.5 px-4 text-center align-middle">
                      <select
                        value={req.status}
                        onChange={(e) => updateRequestStatus(req.id, e.target.value)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold outline-none border cursor-pointer ${statusStyles[req.status] || 'bg-slate-100 text-slate-800 border-slate-200'}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Active">Active</option>
                        <option value="Hold">Hold</option>
                        <option value="Completed">Completed</option>
                        <option value="Reject">Reject</option>
                      </select>
                    </td>

                    <td className="py-3.5 px-4 text-right align-middle">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => navigate(`/requests/edit/${req.id}`)}
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors"
                          title="Edit Request"
                        >
                          <Edit className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => navigate(`/requests/${req.id}`)}
                          className="px-3 py-1.5 bg-[#0F4C81] hover:bg-[#0c3d68] text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-xs transition-colors"
                          title="View Request Details"
                        >
                          <Eye className="w-3.5 h-3.5" /> 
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
          <span>Showing {paginatedRequests.length} of {filteredRequests.length} requests</span>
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
