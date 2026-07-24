import React, { useState } from 'react';
import { DocumentViewerModal } from '../common/DocumentViewerModal';
import {
  X,
  User,
  Phone,
  MapPin,
  Calendar,
  FileText,
  IndianRupee,
  CheckCircle2,
  XCircle,
  Download,
  FileCheck,
  Eye
} from 'lucide-react';

export const RequestDetailModal = ({ request, onClose, onApprove, onReject }) => {
  const [viewingDoc, setViewingDoc] = useState(null);

  if (!request) return null;


  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 animate-in fade-in flex flex-col">
        
        {/* Modal Header */}
        <div className="p-5 bg-[#111827] text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E63946] text-white flex items-center justify-center font-bold text-base shadow-md">
              R
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-bold text-[#FDB515] uppercase tracking-wide">
                  {request.id}
                </span>
                <span className="bg-white/10 text-white text-[10px] px-2 py-0.5 rounded-full font-semibold">
                  {request.category}
                </span>
              </div>
              <h2 className="text-base font-bold text-white leading-tight">
                {request.requestTitle}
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

        {/* Modal Body */}
        <div className="p-6 space-y-6 text-xs text-slate-700">
          {/* Status Banner */}
          <div className={`p-4 rounded-2xl flex items-center justify-between border ${
            request.status === 'Approved' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' :
            request.status === 'Pending' ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-red-50 border-red-200 text-red-900'
          }`}>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wider">Current Request Status</p>
              <p className="text-sm font-black mt-0.5">{request.status}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-extrabold uppercase tracking-wider">Required Financial Assistance</p>
              <p className="text-lg font-black text-[#E63946]">₹{request.requiredAmount.toLocaleString('en-IN')}</p>
            </div>
          </div>

          {/* Applicant Information */}
          <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <User className="w-4 h-4 text-[#0F4C81]" />
              Applicant Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-700">
              <div>
                <span className="text-slate-400 block font-semibold">Full Name:</span>
                <span className="font-bold text-slate-900">{request.applicantName}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Mobile Number:</span>
                <span className="font-bold text-slate-900">{request.mobileNumber}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Submitted Date:</span>
                <span className="font-bold text-slate-900">{request.submittedDate}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Residential Address:</span>
                <span className="font-bold text-slate-900">{request.address}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-sm">Assistance Request Statement</h4>
            <p className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 leading-relaxed">
              {request.description}
            </p>
          </div>

          {/* Supporting Documents Viewer */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-emerald-600" />
              Attached Verification Documents
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(request.supportingDocuments || ["Medical_Report.pdf", "Income_Cert.pdf"]).map((doc, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#0F4C81]" />
                    <span className="font-semibold text-slate-800 line-clamp-1">{doc}</span>
                  </div>
                  <button
                    onClick={() => setViewingDoc(doc)}
                    className="px-2.5 py-1 bg-[#0F4C81] hover:bg-[#0c3c66] text-white font-bold rounded-lg text-xs flex items-center gap-1 transition-all shadow-2xs"
                    title="View Document On Screen"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200"
          >
            Close Window
          </button>

          {request.status === 'Pending' && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  onReject(request.id);
                  onClose();
                }}
                className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <XCircle className="w-4 h-4" />
                <span>Reject</span>
              </button>

              <button
                onClick={() => {
                  onApprove(request.id);
                  onClose();
                }}
                className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-600/30 transition-all flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve & Auto-Create Project</span>
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Embedded Document Viewer Modal */}
      {viewingDoc && (
        <DocumentViewerModal
          documentName={viewingDoc}
          onClose={() => setViewingDoc(null)}
          contextData={request}
        />
      )}
    </div>
  );
};

