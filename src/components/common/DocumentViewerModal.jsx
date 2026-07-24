import React, { useState } from 'react';
import {
  X,
  FileText,
  Printer,
  ZoomIn,
  ZoomOut,
  Maximize2,
  CheckCircle2,
  ShieldCheck,
  Building,
  Calendar,
  User,
  FileCheck,
  Lock
} from 'lucide-react';

export const DocumentViewerModal = ({ documentName, onClose, contextData }) => {
  const [zoomLevel, setZoomLevel] = useState(100);

  if (!documentName) return null;

  const docTitle = typeof documentName === 'string' ? documentName : (documentName.name || 'Verified_Support_Document.pdf');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in">
      <div className="bg-slate-100 rounded-3xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl border border-slate-700 overflow-hidden">
        
        {/* Document Viewer Header Bar */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#E63946] text-white rounded-xl shadow-md">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 border border-emerald-500/30 uppercase tracking-wider">
                  <ShieldCheck className="w-3 h-3" />
                  VERIFIED DOCUMENT PREVIEW
                </span>
                <span className="text-[10px] text-slate-400 font-mono">PDF • 1.4 MB</span>
              </div>
              <h3 className="text-sm font-bold text-white leading-tight mt-0.5 line-clamp-1">
                {docTitle}
              </h3>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center bg-slate-800 rounded-xl p-1 border border-slate-700">
              <button
                onClick={() => setZoomLevel(z => Math.max(60, z - 15))}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="px-2 text-xs font-mono text-slate-300 font-bold">{zoomLevel}%</span>
              <button
                onClick={() => setZoomLevel(z => Math.min(150, z + 15))}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-[#E63946] hover:bg-[#d62839] text-white rounded-xl font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print Document</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Document Display Canvas */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-200/90 flex justify-center">
          <div
            className="bg-white rounded-xl shadow-2xl border border-slate-300 p-8 sm:p-12 w-full max-w-2xl text-slate-900 transition-all duration-200 relative min-h-[750px] flex flex-col justify-between"
            style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
          >
            {/* Watermark Seal */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
              <ShieldCheck className="w-96 h-96 text-slate-900" />
            </div>

            {/* Document Header Letterhead */}
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#E63946] pb-4 mb-6">
                <div>
                  <h1 className="text-xl font-black text-slate-900 tracking-tight">ANBU SUZH ULAGU</h1>
                  <p className="text-xs font-bold text-[#B38E36] tracking-wider uppercase">Charity & Donation Mobile App Platform</p>
                  <p className="text-[10px] text-slate-500 font-medium">Official Mobile Application Verification Portal</p>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-emerald-100 text-emerald-800 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase border border-emerald-300">
                    VERIFIED & APPROVED
                  </span>
                  <p className="text-[10px] text-slate-400 font-mono mt-1">Doc ID: DOC-2026-8891</p>
                </div>
              </div>

              {/* Document Overview Header */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 mb-6 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 font-semibold block">Document Name:</span>
                  <span className="font-bold text-slate-900 break-words">{docTitle}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block">Verification Status:</span>
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Authenticity Verified
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block">Beneficiary Cause:</span>
                  <span className="font-bold text-slate-900">{contextData?.beneficiaryName || contextData?.applicantName || 'Registered Applicant'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block">Verification Date:</span>
                  <span className="font-bold text-slate-900">2026-07-22</span>
                </div>
              </div>

              {/* Simulated Document Content Body */}
              <div className="space-y-4 text-slate-700 text-xs leading-relaxed border-t border-b border-slate-100 py-6">
                <h4 className="font-black text-slate-900 text-sm uppercase tracking-wide border-l-4 border-[#0F4C81] pl-3 py-0.5">
                  OFFICIAL VERIFICATION STATEMENT
                </h4>
                
                <p>
                  This is to certify that the attached document titled <strong className="text-slate-900">"{docTitle}"</strong> has been thoroughly inspected and authenticated by the field audit officer of <strong>Anbu Suzh Ulagu Platform</strong>.
                </p>

                <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 space-y-2 text-slate-800">
                  <h5 className="font-bold text-[#0F4C81] text-xs">Audit Verification Remarks:</h5>
                  <ul className="list-disc pl-4 space-y-1 text-[11px] font-medium text-slate-700">
                    <li>Medical estimate and hospital billing breakdown verified directly with attending physician.</li>
                    <li>Income certificate & residential address matched with mobile app registered user identity.</li>
                    <li>Financial assistance request meets all platform compliance standards for public publication.</li>
                  </ul>
                </div>

                <div className="border border-dashed border-slate-300 p-6 rounded-2xl bg-white text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <p className="font-bold text-slate-900 text-sm">Attached Support Document Preview Active</p>
                  <p className="text-[11px] text-slate-500 max-w-md mx-auto">
                    This document is live and securely stored on the Anbu Suzh Ulagu cloud storage server. No manual download is required.
                  </p>
                </div>
              </div>
            </div>

            {/* Official Signature Seal Footer */}
            <div className="pt-6 border-t border-slate-200 flex items-end justify-between">
              <div>
                <p className="text-[10px] text-slate-400 font-mono">ENCRYPTION: SHA-256 SECURED</p>
                <p className="text-[10px] text-slate-400 font-mono">ANBU SUZH ULAGU TRUST PORTAL</p>
              </div>

              <div className="text-center space-y-1">
                <div className="w-32 h-10 border-b border-slate-400 flex items-center justify-center italic text-slate-600 font-serif font-bold text-sm">
                  Dr. R. Ramanathan
                </div>
                <p className="text-[10px] font-bold text-slate-900">Chief Verification Officer</p>
                <p className="text-[9px] text-slate-500 uppercase font-semibold">Anbu Suzh Ulagu Trust</p>
              </div>
            </div>

          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500 font-medium">Viewing in-app document previewer without downloading.</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs transition-colors"
          >
            Close Document Preview
          </button>
        </div>

      </div>
    </div>
  );
};
