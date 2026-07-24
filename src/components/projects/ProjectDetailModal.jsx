import React, { useState } from 'react';
import { handleImageError } from '../../utils/imageFallback';
import { DocumentViewerModal } from '../common/DocumentViewerModal';

import {
  X,
  User,
  Heart,
  Calendar,
  MapPin,
  TrendingUp,
  Clock,
  Image as ImageIcon,
  Activity,
  DollarSign,
  Phone,
  FileText,
  Building,
  CheckCircle2,
  FileCheck,
  Download,
  Eye
} from 'lucide-react';

export const ProjectDetailModal = ({ project, onClose, transactions }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [viewingDoc, setViewingDoc] = useState(null);


  if (!project) return null;

  // Filter donations related to this project
  const projectDonations = transactions.filter(t => t.projectName === project.name || t.id.includes(project.id));

  const tabs = [
    { id: 'overview', label: 'Project Overview', icon: FileText },
    { id: 'beneficiary', label: 'Beneficiary Info', icon: User },
    { id: 'funding', label: 'Funding Progress', icon: TrendingUp },
    { id: 'donations', label: 'Donation History', icon: Heart },
    { id: 'documents', label: 'Attached Documents', icon: FileCheck },
    { id: 'timeline', label: 'Timeline', icon: Clock },
    { id: 'gallery', label: 'Uploaded Images', icon: ImageIcon },
    { id: 'updates', label: 'Activity Updates', icon: Activity }
  ];


  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-100 animate-in fade-in">
        
        {/* Modal Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 relative">
          <div className="flex items-center gap-3">
            <img
              src={project.coverImage}
              alt={project.name}
              className="w-12 h-12 rounded-xl object-cover border border-white/20 shadow-md bg-slate-800"
              onError={(e) => handleImageError(e, 'project')}
            />

            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold text-[#FDB515] uppercase tracking-wide">
                  {project.id}
                </span>
                <span className="bg-white/10 text-white text-[10px] px-2 py-0.5 rounded-full font-semibold">
                  {project.category}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white leading-tight line-clamp-1">
                {project.name}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-50 border-b border-slate-200 px-5 flex items-center gap-1 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-3.5 py-3 border-b-2 font-semibold text-xs transition-all whitespace-nowrap
                  ${isActive
                    ? 'border-[#E63946] text-[#E63946] bg-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                  }
                `}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Content Body */}
        <div className="p-6 overflow-y-auto flex-1 text-slate-700 text-xs">
          {/* Tab 1: Project Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* 1-Time vs Monthly Helping Plan Widget */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-[#0F4C81] text-white space-y-3 shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow-sm ${
                      project.donationType === 'Monthly Helping'
                        ? 'bg-[#B38E36] text-white'
                        : 'bg-[#E63946] text-white'
                    }`}>
                      {project.donationType === 'Monthly Helping' ? '🔄 Monthly Helping Donation Plan' : '⚡ 1-Time Emergency Donation Help'}
                    </span>
                  </div>
                  {project.donationType === 'Monthly Helping' && (
                    <span className="text-xs font-bold text-[#FDB515] bg-white/10 px-3 py-1 rounded-full border border-white/10">
                      {project.monthlySponsorsCount || 24} Active Monthly Donors
                    </span>
                  )}
                </div>

                {project.donationType === 'Monthly Helping' ? (
                  <div className="space-y-2 pt-1">
                    <p className="text-xs text-slate-200 leading-relaxed">
                      This project operates on a continuous <strong>Monthly Helping Plan</strong>. Donors subscribe to recurring monthly contributions to ensure uninterrupted support every month.
                    </p>
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="p-3 bg-white/10 rounded-xl border border-white/10">
                        <span className="text-[10px] text-slate-300 block font-bold uppercase">Monthly Target</span>
                        <span className="text-base font-black text-white">₹{(project.monthlyTarget || 40000).toLocaleString('en-IN')}/mo</span>
                      </div>
                      <div className="p-3 bg-white/10 rounded-xl border border-white/10">
                        <span className="text-[10px] text-slate-300 block font-bold uppercase">Current Monthly Raised</span>
                        <span className="text-base font-black text-[#FDB515]">₹{(project.monthlyRaised || 28000).toLocaleString('en-IN')}/mo</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1 pt-1">
                    <p className="text-xs text-slate-200">
                      This is a <strong>1-Time Emergency Assistance</strong> campaign with a fixed single-phase target goal.
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#E63946]" />
                    Project Details
                  </h4>
                  <div className="space-y-2">
                    <p><strong className="text-slate-900">Beneficiary:</strong> {project.beneficiaryName}</p>
                    <p><strong className="text-slate-900">Location:</strong> {project.location}</p>
                    <p><strong className="text-slate-900">Duration:</strong> {project.startDate} to {project.endDate}</p>
                    <p><strong className="text-slate-900">Status:</strong> <span className="font-bold text-emerald-600">{project.status}</span></p>
                  </div>
                </div>

                <div className="space-y-3 p-4 rounded-2xl bg-[#E63946]/5 border border-[#E63946]/10">
                  <h4 className="font-bold text-[#E63946] text-sm flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Funding Snapshot
                  </h4>
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-semibold">
                      <span>Goal Amount:</span>
                      <span className="text-slate-900">₹{project.goalAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span>Raised So Far:</span>
                      <span className="text-emerald-600">₹{project.raisedAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span>Remaining Goal:</span>
                      <span className="text-[#E63946]">₹{project.remainingAmount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              </div>


              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-2">Description</h4>
                <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
                  {project.description}
                </p>
              </div>

              {/* Attached Documents Quick Overview Widget */}
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-emerald-900 text-xs uppercase tracking-wider flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-emerald-600" />
                    Verified Support Documents
                  </h4>
                  <button
                    onClick={() => setActiveTab('documents')}
                    className="text-[11px] font-bold text-[#E63946] hover:underline"
                  >
                    View All ({ (project.attachedDocuments || []).length }) →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(project.attachedDocuments || []).slice(0, 2).map((doc, idx) => {
                    const docName = typeof doc === 'string' ? doc : doc.name;
                    return (
                      <div key={idx} className="p-2.5 rounded-xl bg-white border border-emerald-100 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-[#0F4C81]" />
                          <span className="font-semibold text-slate-800 line-clamp-1">{docName}</span>
                        </div>
                        <button
                          onClick={() => setViewingDoc(docName)}
                          className="px-2 py-1 bg-[#0F4C81] hover:bg-[#0c3c66] text-white font-bold rounded-lg text-[11px] flex items-center gap-1 transition-all shadow-2xs"
                          title="View document on screen"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Tab: Attached Documents */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-emerald-600" />
                  Verified Project Support Documents
                </h4>
                <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                  {(project.attachedDocuments || []).length} Document(s) Attached
                </span>
              </div>

              {(project.attachedDocuments || []).length === 0 ? (
                <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
                  No verification documents attached to this project yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(project.attachedDocuments || []).map((doc, idx) => {
                    const docName = typeof doc === 'string' ? doc : doc.name;
                    const docSize = doc.size || '1.4 MB';
                    const docDate = doc.date || project.startDate;
                    return (
                      <div key={idx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-between shadow-xs hover:border-[#E63946] transition-all">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-red-100 text-[#E63946] font-bold">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 line-clamp-1">{docName}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{docSize} • Verified on {docDate}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setViewingDoc(docName)}
                          className="px-3 py-1.5 bg-[#0F4C81] hover:bg-[#0c3c66] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-sm"
                          title="View Document On Screen"
                        >
                          <Eye className="w-4 h-4" />
                          <span>View Document</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}



          {/* Tab 2: Beneficiary Info */}
          {activeTab === 'beneficiary' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#0F4C81] text-white flex items-center justify-center font-bold text-lg">
                    {project.beneficiaryName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{project.beneficiaryName}</h3>
                    <p className="text-slate-500">Target Beneficiary / Applicant</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                  <div>
                    <span className="text-slate-400 font-semibold block">Guardian / Contact:</span>
                    <span className="font-bold text-slate-800">{project.beneficiaryInfo?.fatherName || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block">Mobile Number:</span>
                    <span className="font-bold text-slate-800">{project.beneficiaryInfo?.contact || '+91 98000 00000'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block">Address / Location:</span>
                    <span className="font-bold text-slate-800">{project.beneficiaryInfo?.address || project.location}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block">Doctor / Attending Officer:</span>
                    <span className="font-bold text-slate-800">{project.beneficiaryInfo?.doctorName || 'N/A'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Funding Progress */}
          {activeTab === 'funding' && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-[#111827] text-white space-y-4 shadow-lg">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-[#FDB515] uppercase tracking-wider">
                    Overall Campaign Goal
                  </span>
                  <span className="text-xl font-black text-white">
                    {project.progressPercentage}% Funded
                  </span>
                </div>

                <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden p-0.5">
                  <div
                    className="bg-gradient-to-r from-[#E63946] via-[#FDB515] to-emerald-400 h-full rounded-full transition-all duration-700"
                    style={{ width: `${project.progressPercentage}%` }}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4 text-center pt-2">
                  <div className="p-2 bg-white/5 rounded-xl">
                    <p className="text-[10px] text-slate-400">Target Goal</p>
                    <p className="text-sm font-black text-white mt-0.5">₹{project.goalAmount.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="p-2 bg-white/5 rounded-xl">
                    <p className="text-[10px] text-slate-400">Total Raised</p>
                    <p className="text-sm font-black text-emerald-400 mt-0.5">₹{project.raisedAmount.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="p-2 bg-white/5 rounded-xl">
                    <p className="text-[10px] text-slate-400">Remaining</p>
                    <p className="text-sm font-black text-[#E63946] mt-0.5">₹{project.remainingAmount.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Donation History */}
          {activeTab === 'donations' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm">Donations Received for this Cause</h4>
              {projectDonations.length === 0 ? (
                <div className="p-6 text-center text-slate-500 bg-slate-50 rounded-2xl">
                  No online donations recorded for this specific project yet.
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {projectDonations.map((d) => (
                    <div key={d.id} className="py-3 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-900">{d.userName}</p>
                        <p className="text-[11px] text-slate-400">{d.transactionDate} • {d.paymentMethod}</p>
                      </div>
                      <span className="font-extrabold text-emerald-600 text-sm">
                        +₹{d.amount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 5: Timeline */}
          {activeTab === 'timeline' && (
            <div className="space-y-4">
              <div className="relative pl-6 border-l-2 border-slate-200 space-y-6">
                <div className="relative">
                  <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#E63946] ring-4 ring-white" />
                  <p className="text-[10px] font-bold text-[#E63946]">{project.startDate}</p>
                  <p className="font-bold text-slate-900">Project Launched on Mobile App</p>
                  <p className="text-slate-500 mt-0.5">Fundraising initiated across all categories.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#FDB515] ring-4 ring-white" />
                  <p className="text-[10px] font-bold text-slate-400">Expected End: {project.endDate}</p>
                  <p className="font-bold text-slate-900">Fund Completion Target</p>
                </div>
              </div>
            </div>
          )}

          {/* Tab 6: Uploaded Images */}
          {activeTab === 'gallery' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {(project.gallery || [project.coverImage]).map((img, idx) => (
                  <div key={idx} className="rounded-2xl overflow-hidden border border-slate-200 h-36 bg-slate-100">
                    <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 7: Activity Updates */}
          {activeTab === 'updates' && (
            <div className="space-y-4">
              {(project.updates || []).length === 0 ? (
                <p className="text-slate-500 text-center py-6">No recent activity logs published yet.</p>
              ) : (
                project.updates.map((u, i) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold">
                      <span>UPDATE LOG #{i + 1}</span>
                      <span>{u.date}</span>
                    </div>
                    <h4 className="font-bold text-slate-900">{u.title}</h4>
                    <p className="text-slate-600">{u.note}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs"
          >
            Close Details
          </button>
        </div>
      </div>

      {/* Embedded Document Viewer Modal */}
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

