import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/imageFallback';
import { DocumentViewerModal } from '../../components/common/DocumentViewerModal';
import { formatDateDMY } from '../../utils/dateFormatter';
import {
  ArrowLeft,
  User,
  Heart,
  Calendar,
  MapPin,
  TrendingUp,
  Clock,
  FileText,
  FileCheck,
  Edit,
  Eye,
  CheckCircle2,
  Users,
  IndianRupee
} from 'lucide-react';

export const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, transactions } = useApp();
  const [activeTab, setActiveTab] = useState('donors'); // Default tab to 'donors' for instant view!
  const [viewingDoc, setViewingDoc] = useState(null);

  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="w-full p-12 text-center brand-card space-y-4">
        <h3 className="text-xl font-bold text-slate-900">Project Not Found</h3>
        <p className="text-sm text-slate-500">No charity project matching ID "{id}".</p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#E63946] text-white rounded-xl font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>
      </div>
    );
  }

  // Get Donors & Values associated with this project
  const projectDonors = (transactions || []).filter(
    t => (t.projectName && t.projectName.toLowerCase() === project.name.toLowerCase()) || (t.id && t.id.includes(project.id))
  );

  const totalDonorsCount = projectDonors.length;
  const totalDonatedValue = projectDonors.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);

  const tabs = [
    { id: 'donors', label: `Donors List & Value (${totalDonorsCount})`, icon: Users },
    { id: 'overview', label: 'Project Details', icon: FileText },
    { id: 'beneficiary', label: 'Beneficiary Info', icon: User },
    { id: 'funding', label: 'Funding Progress', icon: TrendingUp },
    { id: 'documents', label: 'Attached Documents', icon: FileCheck }
  ];

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/projects"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#E63946]">{project.id}</span>
              <span className="bg-slate-100 text-slate-700 text-xs px-2.5 py-0.5 rounded-full font-bold">
                {project.category}
              </span>
              <span className="bg-[#0F4C81] text-white text-xs px-2.5 py-0.5 rounded-full font-bold">
                {project.donationType || 'One time'}
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
              {project.name}
            </h2>
          </div>
        </div>

        <button
          onClick={() => navigate(`/projects/edit/${project.id}`)}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md"
        >
          <Edit className="w-4 h-4 text-[#FDB515]" />
          <span>Edit Project</span>
        </button>
      </div>

      {/* Main Banner Card */}
      <div className="brand-card overflow-hidden w-full">
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-100">
          <img
            src={project.coverImage}
            alt={project.name}
            className="w-full h-full object-cover"
            onError={(e) => handleImageError(e, 'project')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-white/90">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4 text-emerald-400" /> Beneficiary: <strong className="text-white">{project.beneficiaryName}</strong>
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-[#FDB515]" /> End Date: <strong className="text-white">{formatDateDMY(project.endDate)}</strong>
              </span>
              <span className="flex items-center gap-1">
                <IndianRupee className="w-4 h-4 text-emerald-300" /> Goal: <strong className="text-white">₹{(project.goalAmount || 0).toLocaleString('en-IN')}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="flex items-center gap-1 p-2 bg-slate-50 border-b border-slate-200 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all
                  ${isActive
                    ? 'bg-[#E63946] text-white shadow-md'
                    : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        <div className="p-6">
          {/* TAB 1: DONORS LIST & VALUE */}
          {activeTab === 'donors' && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-slate-400 uppercase">Total Donors</span>
                  <p className="text-2xl font-black text-slate-900 mt-1">{totalDonorsCount} Donors</p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                  <span className="text-xs font-bold text-emerald-700 uppercase">Achieved / Raised Value</span>
                  <p className="text-2xl font-black text-emerald-700 mt-1">₹{(project.raisedAmount || totalDonatedValue).toLocaleString('en-IN')}</p>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                  <span className="text-xs font-bold text-amber-700 uppercase">Target Goal Amount</span>
                  <p className="text-2xl font-black text-amber-800 mt-1">₹{(project.goalAmount || 0).toLocaleString('en-IN')}</p>
                </div>
              </div>

              {/* Donors List Table */}
              <div className="space-y-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center justify-between">
                  <span>Donors List & Contribution Values</span>
                </h3>

                {projectDonors.length === 0 ? (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-slate-500 font-semibold">
                    No donations recorded for this project yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto w-full rounded-2xl border border-slate-200">
                    <table className="w-full min-w-[750px] text-left border-collapse">
                      <thead>
                        <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                          <th className="py-3.5 px-4 text-left">S.NO</th>
                          <th className="py-3.5 px-4 text-left">DONOR NAME</th>
                          <th className="py-3.5 px-4 text-right">DONATION VALUE (₹)</th>
                          <th className="py-3.5 px-4 text-center">PAYMENT METHOD</th>
                          <th className="py-3.5 px-4 text-center">DATE & TIME</th>
                          <th className="py-3.5 px-4 text-center">STATUS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm font-medium">
                        {projectDonors.map((donor, idx) => (
                          <tr key={donor.id || idx} className="hover:bg-slate-50 transition-colors">
                            <td className="py-3.5 px-4 font-mono font-bold text-slate-400">{idx + 1}</td>
                            <td className="py-3.5 px-4">
                              <p className="font-extrabold text-slate-900">{donor.userName}</p>
                              <p className="text-[10px] text-slate-400 font-mono">ID: {donor.id}</p>
                            </td>
                            <td className="py-3.5 px-4 text-right font-black text-emerald-600 text-base">
                              ₹{(Number(donor.amount) || 0).toLocaleString('en-IN')}
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <span className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-bold">
                                {donor.paymentMethod || 'UPI'}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-center text-xs text-slate-600 font-semibold whitespace-nowrap">
                              {formatDateDMY(donor.transactionDate || donor.date)}
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <span className="bg-emerald-100 text-emerald-700 text-xs px-2.5 py-1 rounded-full font-bold inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Success
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-400 font-bold uppercase block">Category</span>
                  <p className="font-extrabold text-slate-900 mt-1">{project.category}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-400 font-bold uppercase block">Beneficiary Name</span>
                  <p className="font-extrabold text-slate-900 mt-1">{project.beneficiaryName}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-400 font-bold uppercase block">Donation Model</span>
                  <p className="font-extrabold text-[#0F4C81] mt-1">{project.donationType || 'One time'}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-400 font-bold uppercase block">End Date</span>
                  <p className="font-extrabold text-slate-900 mt-1">{project.endDate || 'N/A'}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-400 font-bold uppercase block">Goal Amount (₹)</span>
                  <p className="font-black text-slate-900 text-lg mt-0.5">₹{project.goalAmount?.toLocaleString('en-IN')}</p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                  <span className="text-xs text-emerald-700 font-bold uppercase block">Achieved Amount</span>
                  <p className="font-black text-emerald-700 text-lg mt-0.5">₹{project.raisedAmount?.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-2">
                  Project Description & Usage Plan
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm bg-slate-50 p-4 rounded-2xl border border-slate-200 font-medium">
                  {project.description || 'No description provided.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: BENEFICIARY */}
          {activeTab === 'beneficiary' && (
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                Beneficiary Verification Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-400 font-bold">Full Name</span>
                  <p className="font-bold text-slate-900 mt-0.5">{project.beneficiaryName}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-400 font-bold">Contact Number</span>
                  <p className="font-bold text-slate-900 mt-0.5">{project.beneficiaryInfo?.contact || '+91 98400 12345'}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: FUNDING */}
          {activeTab === 'funding' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-bold text-sm">
                  <span className="text-slate-700">Financial Progress</span>
                  <span className="text-[#E63946]">{project.progressPercentage || 0}% Complete</span>
                </div>
                <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden p-0.5 border border-slate-200">
                  <div
                    className="h-full bg-gradient-to-r from-[#E63946] to-[#FDB515] rounded-full transition-all duration-500"
                    style={{ width: `${project.progressPercentage || 0}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: DOCUMENTS */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                Attached Documents ({project.attachedDocuments?.length || 0})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(project.attachedDocuments && project.attachedDocuments.length > 0 ? project.attachedDocuments : [
                  { name: 'Hospital_Estimate_Certificate.pdf', size: '1.4 MB', date: project.startDate || '2026-07-01', status: 'Verified' },
                  { name: 'Income_Verification_Letter.pdf', size: '820 KB', date: project.startDate || '2026-07-01', status: 'Verified' }
                ]).map((doc, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                    <div>
                      <p className="font-bold text-xs text-slate-900">{doc.name}</p>
                      <p className="text-[10px] text-slate-400">{doc.size} • {doc.date}</p>
                    </div>
                    <button
                      onClick={() => setViewingDoc({ name: doc.name, url: 'sample.pdf' })}
                      className="px-3 py-1.5 bg-[#0F4C81] text-white rounded-lg font-bold text-xs flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {viewingDoc && (
        <DocumentViewerModal
          documentName={viewingDoc}
          onClose={() => setViewingDoc(null)}
          contextData={project}
        />
      )}
    </div>
  );
};
