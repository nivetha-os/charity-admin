import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Users,
  IndianRupee,
  HeartHandshake,
  UserCheck,
  Smartphone,
  Megaphone,
  FolderHeart,
  Inbox,
  CheckCircle2,
  Award,
  Trophy,
  UserX
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid
} from 'recharts';
import {
  monthlyDonationChartData,
  categoryWiseDonationData
} from '../data/initialData';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const { stats = {}, projects = [], campaigns = [], transactions = [], requests = [], setActiveTab, approveRequest } = useApp();

  const summaryCards = [
    {
      title: 'Total Users',
      value: (stats.totalUsers ?? 0).toLocaleString(),
      icon: Users,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      bgLight: 'bg-blue-50'
    },
    {
      title: 'Total Collection',
      value: `₹${(stats.totalCollection ?? 0).toLocaleString('en-IN')}`,
      icon: IndianRupee,
      color: 'bg-emerald-500',
      textColor: 'text-emerald-600',
      bgLight: 'bg-emerald-50'
    },
    {
      title: 'Total Donors',
      value: (stats.totalDonors ?? 0).toLocaleString(),
      icon: HeartHandshake,
      color: 'bg-rose-500',
      textColor: 'text-rose-600',
      bgLight: 'bg-rose-50'
    },
    {
      title: 'Donated Users',
      value: (stats.donatedUsers ?? 0).toLocaleString(),
      icon: UserCheck,
      color: 'bg-violet-500',
      textColor: 'text-violet-600',
      bgLight: 'bg-violet-50'
    },
    {
      title: 'Active Users (App Login Users)',
      value: (stats.activeUsers ?? 0).toLocaleString(),
      icon: Smartphone,
      color: 'bg-sky-500',
      textColor: 'text-sky-600',
      bgLight: 'bg-sky-50'
    },
    {
      title: 'Active Campaigns',
      value: stats.activeCampaigns ?? 0,
      icon: Megaphone,
      color: 'bg-[#FDB515]',
      textColor: 'text-amber-600',
      bgLight: 'bg-amber-50'
    },
    {
      title: 'Active Projects',
      value: stats.activeProjects ?? 0,
      icon: FolderHeart,
      color: 'bg-indigo-500',
      textColor: 'text-indigo-600',
      bgLight: 'bg-indigo-50'
    },
    {
      title: 'Active Requests',
      value: stats.activeRequests ?? 0,
      icon: Inbox,
      color: 'bg-amber-500',
      textColor: 'text-amber-600',
      bgLight: 'bg-amber-50'
    },
    {
      title: 'Approved Requests',
      value: stats.approvedRequests ?? 0,
      icon: CheckCircle2,
      color: 'bg-teal-500',
      textColor: 'text-teal-600',
      bgLight: 'bg-teal-50'
    },
    {
      title: 'Completed Campaigns',
      value: stats.completedCampaigns ?? 0,
      icon: Award,
      color: 'bg-orange-500',
      textColor: 'text-orange-600',
      bgLight: 'bg-orange-50'
    },
    {
      title: 'Completed Projects',
      value: stats.completedProjects ?? 0,
      icon: Trophy,
      color: 'bg-purple-500',
      textColor: 'text-purple-600',
      bgLight: 'bg-purple-50'
    },
    {
      title: 'Non-Donated Users',
      value: (stats.nonDonatedUsers ?? 0).toLocaleString(),
      icon: UserX,
      color: 'bg-slate-500',
      textColor: 'text-slate-600',
      bgLight: 'bg-slate-100'
    }
  ];

  const activeProjectItems = (projects || []).slice(0, 4);
  const recentTxns = (transactions || []).slice(0, 5);
  const recentReqs = (requests || []).slice(0, 5);

  return (
    <div className="space-y-6 pb-12">
      {/* 12 Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="brand-card p-4 flex flex-col justify-between hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-slate-500 tracking-tight">{card.title}</p>
                  <h3 className="text-2xl font-black text-slate-900 mt-1.5 tracking-tight">{card.value}</h3>
                </div>
                <div className={`p-2.5 rounded-2xl shrink-0 ${card.bgLight} ${card.textColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Donations Bar Chart */}
        <div className="lg:col-span-7 brand-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-900">Monthly Donations Trend</h3>

              <p className="text-xs text-slate-500">Total funds collected month-over-month (2026)</p>
            </div>
            <span className="text-xs font-bold text-[#E63946] bg-red-50 px-2.5 py-1 rounded-lg">
              ₹1.97M Total YTD
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyDonationChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} tickFormatter={(val) => `₹${val/1000}k`} />
                <Tooltip
                  formatter={(val) => [`₹${val.toLocaleString('en-IN')}`, 'Donations']}
                  contentStyle={{ backgroundColor: '#111827', borderRadius: '12px', color: '#fff', border: 'none' }}
                />
                <Bar dataKey="amount" fill="#E63946" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category-wise Pie Chart */}
        <div className="lg:col-span-5 brand-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Category Breakdown</h3>
              <p className="text-xs text-slate-500">Distribution across donation causes</p>
            </div>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryWiseDonationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryWiseDonationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => [`₹${val.toLocaleString('en-IN')}`, 'Raised']}
                  contentStyle={{ backgroundColor: '#111827', borderRadius: '12px', color: '#fff', border: 'none' }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value) => <span className="text-xs font-semibold text-slate-700">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Campaign Progress Cards & Project Progress Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Campaign Performance Progress Cards */}
        <div className="lg:col-span-6 brand-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Campaign Performance Trends</h3>
              <p className="text-xs text-slate-500">Weekly fundraising growth across top campaigns</p>
            </div>
            <button
              onClick={() => navigate('/campaigns')}
              className="text-xs font-semibold text-[#E63946] hover:underline"
            >
              View All Campaigns →
            </button>
          </div>

          <div className="space-y-3.5">
            {campaigns.slice(0, 4).map((cmp) => {
              const target = cmp.targetGoal || 150000;
              const raised = cmp.raisedAmount || (target * 0.75);
              const pct = Math.min(100, Math.round((raised / target) * 100));
              return (
                <div key={cmp.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 line-clamp-1">{cmp.name || cmp.title}</span>
                    <span className="font-extrabold text-[#FDB515] bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200 shrink-0 ml-2">{pct}%</span>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-[#FDB515] to-[#E63946] h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Category: <strong className="text-slate-900">{cmp.category}</strong></span>
                    <span>Location: <strong className="text-slate-900">{cmp.location || 'Tamil Nadu'}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>


        {/* Project Progress Cards */}
        <div className="lg:col-span-6 brand-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Active Project Progress</h3>
              <p className="text-xs text-slate-500">Funding progress of featured causes</p>
            </div>
            <button
              onClick={() => navigate('/projects')}
              className="text-xs font-semibold text-[#E63946] hover:underline"
            >
              View All Projects →
            </button>
          </div>

          <div className="space-y-3.5">
            {activeProjectItems.map((proj) => (
              <div key={proj.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900 line-clamp-1">{proj.name}</span>
                  <span className="font-extrabold text-[#E63946] shrink-0 ml-2">{proj.progressPercentage}%</span>
                </div>
                
                {/* Progress bar */}
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#E63946] to-[#FDB515] h-full rounded-full transition-all duration-500"
                    style={{ width: `${proj.progressPercentage}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Raised: <strong className="text-slate-900">₹{(proj.raisedAmount || 0).toLocaleString('en-IN')}</strong></span>
                  <span>Goal: <strong className="text-slate-900">₹{(proj.goalAmount || 0).toLocaleString('en-IN')}</strong></span>
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-200/50">
                  <span>Start: <strong className="text-slate-700">{proj.startDate || 'N/A'}</strong></span>
                  <span>End: <strong className="text-slate-700">{proj.endDate || 'N/A'}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Transactions Table */}
        <div className="lg:col-span-7 brand-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Transactions</h3>
              <p className="text-xs text-slate-500">Latest payment contributions via mobile app</p>
            </div>
            <button
              onClick={() => navigate('/transactions')}
              className="text-xs font-semibold text-[#E63946] hover:underline"
            >
              All Transactions →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#E63946] text-white text-[11px] font-bold uppercase tracking-wider">
                  <th className="py-2.5 px-3 rounded-l-lg text-left">TXN ID</th>
                  <th className="py-2.5 px-3 text-left">DONOR</th>
                  <th className="py-2.5 px-3 text-right">AMOUNT</th>
                  <th className="py-2.5 px-3 text-center">METHOD</th>
                  <th className="py-2.5 px-3 text-center rounded-r-lg">STATUS</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-xs">
                {recentTxns.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-3 text-left align-middle font-semibold text-slate-900">{txn.id}</td>
                    <td className="py-2.5 px-3 text-left align-middle font-medium text-slate-700">{txn.userName}</td>
                    <td className="py-2.5 px-3 text-right align-middle font-bold text-slate-900">₹{(txn.amount || 0).toLocaleString('en-IN')}</td>
                    <td className="py-2.5 px-3 text-center align-middle">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium text-[10px] inline-block">
                        {txn.paymentMethod}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center align-middle">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-block ${
                        txn.paymentStatus === 'Success' ? 'bg-emerald-100 text-emerald-700' :
                        txn.paymentStatus === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {txn.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Requests Table */}
        <div className="lg:col-span-5 brand-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Pending Requests</h3>
              <p className="text-xs text-slate-500">Applicant assistance submissions</p>
            </div>
            <button
              onClick={() => navigate('/requests')}
              className="text-xs font-semibold text-[#E63946] hover:underline"
            >
              Manage ({stats.pendingRequests ?? 0}) →
            </button>
          </div>

          <div className="space-y-3">
            {recentReqs.map((req) => (
              <div key={req.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-slate-900">{req.applicantName}</div>
                  <div className="text-[11px] text-slate-500 line-clamp-1">{req.requestTitle}</div>
                  <div className="text-[10px] font-semibold text-[#E63946]">
                    ₹{(req.requiredAmount || 0).toLocaleString('en-IN')} • {req.category}
                  </div>
                </div>

                {req.status === 'Pending' ? (
                  <button
                    onClick={() => approveRequest(req.id)}
                    className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold shadow-xs transition-all shrink-0 ml-2"
                  >
                    Approve
                  </button>
                ) : (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    req.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {req.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
