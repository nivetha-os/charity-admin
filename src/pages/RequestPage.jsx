import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Search,
  Plus,
  Eye,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const RequestPage = () => {
  const navigate = useNavigate();
  const {
    requests,
    categories,
    approveRequest,
    rejectRequest
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredRequests = requests.filter(r => {
    const matchesSearch = r.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.requestTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.mobileNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    const matchesCat = categoryFilter === 'All' || r.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCat;
  });

  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage) || 1;
  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Page Title & Action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Assistance Request Management
          </h2>
          <p className="text-sm font-semibold text-slate-500">
            Review financial support applications submitted by registered mobile app users.
          </p>
        </div>

        <button
          onClick={() => navigate('/requests/new')}
          className="px-4 py-2.5 bg-gradient-to-r from-[#E63946] to-[#d62839] hover:from-[#d62839] hover:to-[#c01f2f] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#E63946]/20 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>New Application Form</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="brand-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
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
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#E63946] outline-none text-slate-800"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending ({requests.filter(r => r.status === 'Pending').length})</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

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
      <div className="brand-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4 rounded-l-xl text-left">S.NO & REQUEST ID</th>
                <th className="py-3.5 px-4 text-left">APPLICANT & CONTACT</th>
                <th className="py-3.5 px-4 text-left">CATEGORY & TITLE</th>
                <th className="py-3.5 px-4 text-right">REQUIRED AMOUNT</th>
                <th className="py-3.5 px-4 text-center">STATUS</th>
                <th className="py-3.5 px-4 text-right rounded-r-xl">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm font-medium">
              {paginatedRequests.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No requests found matching current filter criteria.
                  </td>
                </tr>
              ) : (
                paginatedRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 text-left align-middle">
                      <div className="font-mono font-bold text-slate-900">{req.id}</div>
                      <div className="text-[10px] text-slate-400">{req.submittedDate}</div>
                    </td>
                    <td className="py-3.5 px-4 text-left align-middle">
                      <div className="font-bold text-slate-900">{req.applicantName}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{req.mobileNumber}</div>
                    </td>
                    <td className="py-3.5 px-4 text-left align-middle max-w-xs">
                      <span className="text-[10px] font-bold text-[#0F4C81] uppercase bg-blue-50 px-2 py-0.5 rounded">
                        {req.category}
                      </span>
                      <div className="font-semibold text-slate-800 line-clamp-1 mt-1">{req.requestTitle}</div>
                    </td>
                    <td className="py-3.5 px-4 text-right align-middle font-black text-slate-900">
                      ₹{req.requiredAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-center align-middle">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        req.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                        req.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-700'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right align-middle">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => navigate(`/requests/${req.id}`)}
                          className="p-1.5 text-slate-600 hover:text-[#0F4C81] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                          title="view details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {req.status === 'Pending' && (
                          <>
                            <button
                              onClick={() => approveRequest(req.id)}
                              className="p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-xs transition-colors"
                              title="approve"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => rejectRequest(req.id)}
                              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="delete"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </>
                        )}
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
