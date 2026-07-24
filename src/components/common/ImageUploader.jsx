import React, { useState, useRef } from 'react';
import { UploadCloud as UploadIcon, X as RemoveIcon, Image as ImgIcon, Link as LinkIcon } from 'lucide-react';


export const ImageUploader = ({ value, onChange, label = "Upload Image" }) => {
  const [dragActive, setDragActive] = useState(false);
  const [useUrlMode, setUseUrlMode] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  return (
    <div className="space-y-2 text-xs">
      <div className="flex items-center justify-between">
        <label className="block font-bold text-slate-700">{label}</label>
        <button
          type="button"
          onClick={() => setUseUrlMode(!useUrlMode)}
          className="text-[11px] text-[#0F4C81] hover:underline font-semibold flex items-center gap-1"
        >
          <LinkIcon className="w-3 h-3" />
          <span>{useUrlMode ? "Switch to File Upload" : "Enter Image URL"}</span>
        </button>
      </div>

      {useUrlMode ? (
        <div className="space-y-2">
          <input
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://images.unsplash.com/..."
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-[#E63946] outline-none"
          />
          {value && (
            <div className="relative w-full h-32 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img src={value} alt="Preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {value ? (
            <div className="relative w-full h-36 rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-100 group shadow-xs">
              <img src={value} alt="Uploaded preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 bg-white text-slate-900 rounded-xl font-bold text-xs shadow-md hover:bg-slate-100"
                >
                  Change Image
                </button>
                <button
                  type="button"
                  onClick={() => onChange('')}
                  className="p-1.5 bg-red-600 text-white rounded-xl hover:bg-red-700 shadow-md"
                >
                  <RemoveIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`
                border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2
                ${dragActive ? 'border-[#E63946] bg-red-50/50' : 'border-slate-300 hover:border-[#E63946] hover:bg-slate-50'}
              `}
            >
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[#E63946]">
                <UploadIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-xs">
                  Click to upload <span className="text-slate-500 font-normal">or drag & drop image</span>
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  PNG, JPG, WEBP or GIF (Max 5MB)
                </p>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
};
