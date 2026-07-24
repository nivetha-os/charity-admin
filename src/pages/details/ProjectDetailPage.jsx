import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/imageFallback';
import { DocumentViewerModal } from '../../components/common/DocumentViewerModal';
import {
  ArrowLeft,
  User,
  Heart,
  Calendar,
  MapPin,
  TrendingUp,
  Clock,
  Image as ImageIcon,
  Activity,
  Phone,
  FileText,
  CheckCircle2,
  FileCheck,
  Edit,
  Eye
} from 'lucide-react';

export const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, transactions } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [viewingDoc, setViewingDoc] = useState(null);

  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto p-12 text-center brand-card space-y-4">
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

  const projectDonations = (transactions || []).filter(
    t => t.projectName === project.name || t.id.includes(project.id)
  );

  const tabs = [
    { id: 'overview', label: 'Project Overview', icon: FileText },
    { id: 'beneficiary', label: 'Beneficiary Info', icon: User },
    { id: 'funding', label: 'Funding Progress', icon: TrendingUp },
    { id: 'donations', label: 'Donation History', icon: Heart },
    { id: 'documents', label: 'Attached Documents', icon: FileCheck },
    { id: 'updates', label: 'Activity Updates', icon: Activity }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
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
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {project.name}
            </h2>
          </div>
        </div>

        <button
          onClick={() => navigate(`/projects/edit/${project.id}`)}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm flex items-center gap-2 transition-all"
        >
          <Edit className="w-4 h-4 text-[#FDB515]" />
          <span>Edit Project</span>
        </button>
      </div>

      {/* Main Banner Card */}
      <div className="brand-card overflow-hidden">
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-100">
          <img
            src={project.coverImage}
            alt={project.name}
            className="w-full h-full object-cover"
            onError={(e) => handleImageError(e, 'project')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-white/80">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-[#E63946]" /> {project.location}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-[#FDB515]" /> {project.startDate} to {project.endDate}
              </span>
              <span className="flex items-center gap-1">
                <User className="w-4 h-4 text-emerald-400" /> Beneficiary: {project.beneficiaryName}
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
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-2">
                  Project Description
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {project.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <p className="text-xs font-bold text-slate-400">Total Goal</p>
                  <p className="text-xl font-black text-slate-900 mt-1">₹{project.goalAmount?.toLocaleString('en-IN')}</p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200/60">
                  <p className="text-xs font-bold text-emerald-600">Raised Amount</p>
                  <p className="text-xl font-black text-emerald-700 mt-1">₹{project.raisedAmount?.toLocaleString('en-IN')}</p>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/60">
                  <p className="text-xs font-bold text-amber-600">Progress</p>
                  <p className="text-xl font-black text-amber-700 mt-1">{project.progressPercentage || 0}%</p>
                </div>
              </div>
            </div>
          )}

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
                  <p className="font-bold text-slate-900 mt-0.5">{project.beneficiaryInfo?.contact || '+91 90000 00000'}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-400 font-bold">Guardian / Father Name</span>
                  <p className="font-bold text-slate-900 mt-0.5">{project.beneficiaryInfo?.fatherName || 'Applicant'}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-400 font-bold">Consulting Doctor / Institution</span>
                  <p className="font-bold text-slate-900 mt-0.5">{project.beneficiaryInfo?.doctorName || 'N/A'}</p>
                </div>
              </div>
            </div>
          )}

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

          {activeTab === 'donations' && (
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                Recent Contributions ({projectDonations.length})
              </h3>
              {projectDonations.length === 0 ? (
                <p className="text-xs text-slate-500 py-4">No individual donations logged for this project yet.</p>
              ) : (
                <div className="space-y-2">
                  {projectDonations.map(t => (
                    <div key={t.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-slate-900">{t.userName}</p>
                        <p className="text-[10px] text-slate-400">{t.date} • {t.paymentMethod}</p>
                      </div>
                      <span className="font-black text-emerald-600 text-sm">₹{t.amount?.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                Verified Medical / Financial Documents
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(project.attachedDocuments || [
                  { name: 'Hospital_Estimate_Certificate.pdf', size: '1.4 MB', date: project.startDate, status: 'Verified' },
                  { name: 'Income_Verification_Letter.pdf', size: '820 KB', date: project.startDate, status: 'Verified' }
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

          {activeTab === 'updates' && (
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                Project Milestone Log
              </h3>
              <div className="space-y-3">
                {(project.updates || [
                  { date: project.startDate, title: 'Project Officially Published', note: 'Project created and verified by admin team.' }
                ]).map((u, i) => (
                  <div key={i} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">{u.title}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{u.date}</span>
                    </div>
                    <p className="text-xs text-slate-600">{u.note}</p>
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
