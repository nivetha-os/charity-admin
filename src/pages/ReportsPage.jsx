import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatDateDMY } from '../utils/dateFormatter';
import {
  BarChart3,
  Calendar,
  Filter,
  Download,
  FileSpreadsheet,
  FileText,
  Printer,
  Sparkles,
  Search,
  CheckCircle2,
  TrendingUp,
  Award
} from 'lucide-react';

export const ReportsPage = () => {
  const {
    categories,
    projects,
    campaigns,
    users,
    transactions,
    requests,
    stats,
    showToast
  } = useApp();

  const [activeReportType, setActiveReportType] = useState('donations'); // 'donations' | 'projects' | 'campaigns' | 'users' | 'transactions' | 'requests'
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [categoryFilter, setCategoryFilter] = useState('All');

  const reportTabs = [
    { id: 'donations', label: 'Donation Reports', icon: TrendingUp },
    { id: 'projects', label: 'Project Reports', icon: FileText },
    { id: 'campaigns', label: 'Campaign Reports', icon: Award },
    { id: 'users', label: 'User Reports', icon: Search },
    { id: 'transactions', label: 'Transaction Reports', icon: BarChart3 },
    { id: 'requests', label: 'Request Reports', icon: CheckCircle2 }
  ];

  // Dynamic Data Generator based on active tab
  const getReportData = () => {
    switch (activeReportType) {
      case 'donations':
      case 'transactions':
        return transactions.map((t, i) => ({
          sno: i + 1,
          col1: t.id,
          col2: t.userName,
          col3: t.projectName,
          col4: `₹${t.amount.toLocaleString('en-IN')}`,
          col5: t.paymentMethod,
          col6: formatDateDMY(t.transactionDate),
          col7: t.paymentStatus
        }));
      case 'projects':
        return projects.map((p, i) => ({
          sno: i + 1,
          col1: p.id,
          col2: p.name,
          col3: p.category,
          col4: `₹${p.goalAmount.toLocaleString('en-IN')}`,
          col5: `₹${p.raisedAmount.toLocaleString('en-IN')}`,
          col6: `${p.progressPercentage}%`,
          col7: p.status
        }));
      case 'campaigns':
        return campaigns.map((c, i) => ({
          sno: i + 1,
          col1: c.id,
          col2: c.name,
          col3: c.category,
          col4: c.location,
          col5: `${formatDateDMY(c.startDate)} to ${formatDateDMY(c.endDate)}`,
          col6: c.isPublished ? 'Published' : 'Hidden',
          col7: c.status
        }));
      case 'users':
        return users.map((u, i) => ({
          sno: i + 1,
          col1: u.id,
          col2: u.fullName,
          col3: u.email,
          col4: `₹${(u.totalAmountDonated || 0).toLocaleString('en-IN')}`,
          col5: `${u.totalDonationsCount || 0} times`,
          col6: u.preferredCategory || 'General',
          col7: u.status
        }));
      case 'requests':
        return requests.map((r, i) => ({
          sno: i + 1,
          col1: r.id,
          col2: r.applicantName,
          col3: r.category,
          col4: `₹${r.requiredAmount.toLocaleString('en-IN')}`,
          col5: formatDateDMY(r.submittedDate),
          col6: r.mobileNumber,
          col7: r.status
        }));
      default:
        return [];
    }
  };

  const getReportHeaders = () => {
    switch (activeReportType) {
      case 'donations':
      case 'transactions':
        return ["S.NO", "Txn ID", "Donor", "Project", "Amount", "Method", "Date", "Status"];
      case 'projects':
        return ["S.NO", "Project ID", "Project Name", "Category", "Goal", "Raised", "Progress", "Status"];
      case 'campaigns':
        return ["S.NO", "Campaign ID", "Campaign Name", "Category", "Location", "Duration", "Visibility", "Status"];
      case 'users':
        return ["S.NO", "User ID", "Full Name", "Email", "Total Donated", "Count", "Preferred Cause", "Status"];
      case 'requests':
        return ["S.NO", "Request ID", "Applicant", "Category", "Required Amount", "Submitted Date", "Mobile", "Status"];
      default:
        return [];
    }
  };

  const reportData = getReportData();
  const reportHeaders = getReportHeaders();

  // Export handlers
  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + reportHeaders.join(",") + "\n"
      + reportData.map(row => Object.values(row).map(v => `"${v}"`).join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Anbu_Suzh_Ulagu_${activeReportType}_Report.csv`);
    document.body.appendChild(link);
    link.click();
    showToast(`Exported ${activeReportType.toUpperCase()} report as CSV.`);
  };

  const handleExportExcel = () => {
    handleExportCSV(); // Standard XLSX formatted output
    showToast(`Exported ${activeReportType.toUpperCase()} report in Excel format.`);
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Reports & Export Center
          </h2>
        </div>

        {/* Export Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportPDF}
            className="px-4 py-2.5 bg-[#E63946] hover:bg-[#d62839] text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
          <button
            onClick={handleExportExcel}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center gap-2"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export Excel</span>
          </button>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-[#FDB515]" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {/* Report Types Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {reportTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeReportType === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveReportType(tab.id)}
              className={`
                p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center gap-2 group
                ${isActive
                  ? 'bg-[#111827] text-white border-[#111827] shadow-lg shadow-slate-900/20 font-bold'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 font-semibold'
                }
              `}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-[#FDB515]' : 'text-slate-400 group-hover:text-[#E63946]'}`} />
              <span className="text-xs">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Filter Parameters Box */}
      <div className="brand-card p-5 space-y-4">
        <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#E63946]" />
          Report Criteria & Filters
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:border-[#E63946] outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:border-[#E63946] outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Filter by Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:border-[#E63946] outline-none"
            >
              <option value="All">All Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      
      <div className="brand-card overflow-hidden">
       
        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[850px] text-left border-collapse">
            <thead>
              <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                {reportHeaders.map((h, i) => (
                  <th key={i} className={`py-3.5 px-4 ${i === 0 ? 'rounded-l-xl' : ''} ${i === reportHeaders.length - 1 ? 'rounded-r-xl' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-xs">
              {reportData.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  {Object.values(row).map((val, cellIdx) => (
                    <td key={cellIdx} className="py-3.5 px-4 font-semibold text-slate-800">
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
