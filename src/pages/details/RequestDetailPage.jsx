import React, { useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { DocumentViewerModal } from '../../components/common/DocumentViewerModal';
import { formatDateDMY } from '../../utils/dateFormatter';
import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  Calendar,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  PauseCircle,
  PlayCircle,
  UploadCloud,
  X,
  Plus,
  Image as ImageIcon,
  Check,
  Eye,
  CalendarCheck
} from 'lucide-react';

export const RequestDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { requests, updateRequestStatus, updateRequest } = useApp();
  const [viewingDoc, setViewingDoc] = useState(null);
  
  const photoInputRef = useRef(null);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [completionEndDate, setCompletionEndDate] = useState(new Date().toISOString().split('T')[0]);

  const req = requests.find(r => r.id === id);

  if (!req) {
    return (
      <div className="w-full p-12 text-center brand-card space-y-4">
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

  // Status Colors & Badges
  const statusStyles = {
    Completed: 'bg-emerald-500 text-white',
    Active: 'bg-[#0F4C81] text-white',
    Hold: 'bg-purple-600 text-white',
    Pending: 'bg-[#FDB515] text-slate-950',
    Reject: 'bg-red-600 text-white',
    Rejected: 'bg-red-600 text-white',
    Approved: 'bg-emerald-600 text-white'
  };

  const handleStatusChange = (newStatus) => {
    if (newStatus === 'Completed') {
      setShowCompleteModal(true);
    } else {
      updateRequestStatus(req.id, newStatus);
    }
  };

  const handleConfirmComplete = () => {
    updateRequestStatus(req.id, 'Completed', completionEndDate);
    setShowCompleteModal(false);
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const currentPhotos = req.photos || [];
        updateRequest({
          ...req,
          photos: [...currentPhotos, reader.result]
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (indexToRemove) => {
    const currentPhotos = req.photos || [];
    updateRequest({
      ...req,
      photos: currentPhotos.filter((_, idx) => idx !== indexToRemove)
    });
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
              {req.requestTitle}
            </h2>
          </div>
        </div>
      </div>

      {/* Admin Status Mark As Toolbar */}
      <div className="brand-card p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 text-white">
        <div className="flex items-center gap-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Admin Status Mark As:
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-extrabold shadow-sm ${statusStyles[req.status] || 'bg-slate-700 text-white'}`}>
            {req.status}
          </span>
          {req.endDate && req.status === 'Completed' && (
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
              <CalendarCheck className="w-3.5 h-3.5" /> End Date: {formatDateDMY(req.endDate)}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => handleStatusChange('Completed')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs ${
              req.status === 'Completed' ? 'bg-emerald-500 text-white ring-2 ring-emerald-300' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> Completed
          </button>

          <button
            onClick={() => handleStatusChange('Active')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs ${
              req.status === 'Active' ? 'bg-[#0F4C81] text-white ring-2 ring-blue-300' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
          >
            <PlayCircle className="w-3.5 h-3.5" /> Active
          </button>

          <button
            onClick={() => handleStatusChange('Hold')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs ${
              req.status === 'Hold' ? 'bg-purple-600 text-white ring-2 ring-purple-300' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
          >
            <PauseCircle className="w-3.5 h-3.5" /> Hold
          </button>

          <button
            onClick={() => handleStatusChange('Pending')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs ${
              req.status === 'Pending' ? 'bg-[#FDB515] text-slate-950 ring-2 ring-amber-300' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" /> Pending
          </button>

          <button
            onClick={() => handleStatusChange('Reject')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs ${
              req.status === 'Reject' || req.status === 'Rejected' ? 'bg-red-600 text-white ring-2 ring-red-300' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
          >
            <XCircle className="w-3.5 h-3.5" /> Reject
          </button>
        </div>
      </div>

      {/* Main Request Body Card */}
      <div className="brand-card p-6 sm:p-8 space-y-6">
        {/* Top Overview Bar */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block">Current Status</span>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold mt-1 ${statusStyles[req.status] || 'bg-slate-700 text-white'}`}>
              {req.status}
            </span>
          </div>

          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block">Required Amount</span>
            <strong className="text-xl font-black text-slate-900 mt-1 block">₹{(req.requiredAmount || 0).toLocaleString('en-IN')}</strong>
          </div>

          {req.endDate && (
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block">Completion End Date</span>
              <strong className="text-sm font-extrabold text-emerald-700 mt-1 block">{formatDateDMY(req.endDate)}</strong>
            </div>
          )}
        </div>

        {/* Applicant Details Grid */}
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
            <p className="font-bold text-slate-900">{formatDateDMY(req.submittedDate)}</p>
          </div>
        </div>

        {/* Detailed Description */}
        <div className="space-y-2">
          <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
            Applicant Reason 
          </h3>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed text-sm font-medium">
            {req.description}
          </div>
        </div>

        {/* Photo Upload Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4 text-[#E63946]" />
              <span>Photo Upload</span>
            </h3>
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              className="text-xs text-[#E63946] hover:underline font-bold flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              <span>Upload Photos</span>
            </button>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
            {(!req.photos || req.photos.length === 0) ? (
              <div
                onClick={() => photoInputRef.current?.click()}
                className="border-2 border-dashed border-slate-300 hover:border-[#E63946] hover:bg-white rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2"
              >
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[#E63946]">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-slate-700">Click to upload request verification photos</p>
                <p className="text-[11px] text-slate-400">Select image files (JPEG, PNG)</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {req.photos.map((photo, idx) => (
                  <div key={idx} className="relative group w-full h-28 rounded-xl overflow-hidden border border-slate-300 bg-white shadow-xs">
                    <img src={photo} alt={`Request Photo ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-lg opacity-90 hover:opacity-100 transition-opacity shadow-sm"
                      title="Remove Photo"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  className="w-full h-28 rounded-xl border-2 border-dashed border-slate-300 hover:border-[#E63946] hover:bg-white flex flex-col items-center justify-center gap-1 text-slate-500 hover:text-[#E63946] transition-all"
                >
                  <Plus className="w-5 h-5" />
                  <span className="text-[11px] font-bold">Add More</span>
                </button>
              </div>
            )}

            <input
              ref={photoInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Attached Verification Documents */}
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
                  <p className="text-[10px] text-slate-400">Verified document • Attached by applicant</p>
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

      {/* Completed End Date Modal Popup */}
      {showCompleteModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Mark Request as Completed</span>
              </h3>
              <button
                onClick={() => setShowCompleteModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs font-semibold">
              <p className="text-slate-600">
                Please confirm the completion date for Request <strong>#{req.id}</strong> ({req.applicantName}):
              </p>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                  Completion End Date *
                </label>
                <input
                  type="date"
                  value={completionEndDate}
                  onChange={(e) => setCompletionEndDate(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-emerald-600 rounded-xl text-slate-900 font-bold outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => setShowCompleteModal(false)}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 font-bold text-xs rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmComplete}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Confirm & Mark Completed</span>
              </button>
            </div>
          </div>
        </div>
      )}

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
