import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { DocumentViewerModal } from '../../components/common/DocumentViewerModal';
import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  Calendar,
  FileText,
  CheckCircle2,
  XCircle,
  FileCheck,
  Eye
} from 'lucide-react';

export const RequestDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { requests, approveRequest, rejectRequest } = useApp();
  const [viewingDoc, setViewingDoc] = useState(null);

  const req = requests.find(r => r.id === id);

  if (!req) {
    return (
      <div className="max-w-3xl mx-auto p-12 text-center brand-card space-y-4">
        <h3 className="text-xl font-bold text-slate-900">Request Not Found</h3>
        <p className="text-sm text-slate-500">No assistance application matching ID "{id}".</p>
        <Link
          to="/requests"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#E63946] text-white rounded-xl font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Requests
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/requests"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#E63946]">{req.id}</span>
              <span className="bg-slate-100 text-slate-700 text-xs px-2.5 py-0.5 rounded-full font-bold">
                {req.category}
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {req.requestTitle}
            </h2>
          </div>
        </div>

        {req.status === 'Pending' && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                approveRequest(req.id);
                navigate('/projects');
              }}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm flex items-center gap-2 shadow-md"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Approve & Create Project</span>
            </button>
            <button
              onClick={() => {
                rejectRequest(req.id);
              }}
              className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-xl font-bold text-sm flex items-center gap-2"
            >
              <XCircle className="w-4 h-4" />
              <span>Reject</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Request Card */}
      <div className="brand-card p-6 sm:p-8 space-y-6">
        {/* Status Indicator */}
        <div className={`p-4 rounded-2xl flex items-center justify-between border ${
          req.status === 'Approved' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' :
          req.status === 'Pending' ? 'bg-amber-50 border-amber-200 text-amber-900' :
          'bg-red-50 border-red-200 text-red-800'
        }`}>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider">Application Status</span>
            <p className="text-base font-black capitalize mt-0.5">{req.status}</p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold uppercase tracking-wider">Required Funding</span>
            <p className="text-xl font-black text-slate-900 mt-0.5">₹{req.requiredAmount?.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Applicant Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-1">
              <User className="w-4 h-4 text-[#E63946]" /> Applicant Full Name
            </div>
            <p className="font-bold text-slate-900">{req.applicantName}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-1">
              <Phone className="w-4 h-4 text-[#0F4C81]" /> Contact Mobile Number
            </div>
            <p className="font-bold text-slate-900 font-mono">{req.mobileNumber}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-1">
              <MapPin className="w-4 h-4 text-emerald-600" /> Residential Address
            </div>
            <p className="font-bold text-slate-900">{req.address}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-1">
              <Calendar className="w-4 h-4 text-[#FDB515]" /> Application Submitted Date
            </div>
            <p className="font-bold text-slate-900">{req.submittedDate}</p>
          </div>
        </div>

        {/* Detailed Explanation */}
        <div className="space-y-2">
          <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
            Applicant Explanation & Reason for Assistance
          </h3>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed text-sm">
            {req.description}
          </div>
        </div>

        {/* Attached Documents */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
            Supporting Verification Documents
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(req.supportingDocuments || [
              { name: 'Income_Certificate_Self.pdf', size: '1.1 MB', date: req.submittedDate, status: 'Attached' },
              { name: 'Medical_Bills_Receipt.pdf', size: '2.4 MB', date: req.submittedDate, status: 'Attached' }
            ]).map((doc, idx) => (
              <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-slate-900">{typeof doc === 'string' ? doc : doc.name}</p>
                  <p className="text-[10px] text-slate-400">Verified document • Attached by user</p>
                </div>
                <button
                  onClick={() => setViewingDoc({ name: typeof doc === 'string' ? doc : doc.name, url: 'sample.pdf' })}
                  className="px-3 py-1.5 bg-[#0F4C81] text-white rounded-lg font-bold text-xs flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" /> Inspect
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {viewingDoc && (
        <DocumentViewerModal
          documentName={viewingDoc}
          onClose={() => setViewingDoc(null)}
          contextData={req}
        />
      )}
    </div>
  );
};
