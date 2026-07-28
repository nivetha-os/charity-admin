import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { handleImageError } from '../utils/imageFallback';
import { formatDateDMY } from '../utils/dateFormatter';

import {
  Plus,
  Search,
  Calendar,
  MapPin,
  ExternalLink,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  User,
  Phone,
  Building,
  X,
  Clock,
  Images
} from 'lucide-react';

export const CampaignPage = () => {
  const navigate = useNavigate();
  const { campaigns, categories, deleteCampaign, togglePublishCampaign } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // View Modal State
  const [viewingCampaign, setViewingCampaign] = useState(null);

  const filteredCampaigns = campaigns.filter(c => {
    const matchesSearch = (c.eventName || c.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (c.location || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchesCat = categoryFilter === 'All' || c.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCat;
  });

  const statusColors = {
    Active: 'bg-emerald-500 text-white',
    Upcoming: 'bg-[#FDB515] text-slate-950',
    Completed: 'bg-[#0F4C81] text-white',
    Cancelled: 'bg-red-500 text-white'
  };

  const formatDateTime = (dtStr) => {
    if (!dtStr) return 'N/A';
    try {
      if (dtStr.includes('T')) {
        const [date, time] = dtStr.split('T');
        return `${date} at ${time}`;
      }
      return dtStr;
    } catch {
      return dtStr;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Title & Action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Campaign Management
          </h2>
        </div>

        <button
          onClick={() => navigate('/campaigns/new')}
          className="px-4 py-2.5 bg-gradient-to-r from-[#E63946] to-[#d62839] hover:from-[#d62839] hover:to-[#c01f2f] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#E63946]/20 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add New Campaign</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="brand-card p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search campaigns, events, locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-[#E63946] outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
         
        
        </div>
      </div>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCampaigns.length === 0 ? (
          <div className="col-span-full brand-card p-12 text-center text-slate-500 font-semibold">
            No campaigns matching filters. Click "Add New Campaign" to create one!
          </div>
        ) : (
          filteredCampaigns.map((camp) => (
            <div key={camp.id} className="brand-card overflow-hidden flex flex-col justify-between group">
              <div>
                {/* Banner Header */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100 cursor-pointer" onClick={() => setViewingCampaign(camp)}>
                  <img
                    src={camp.banner}
                    alt={camp.eventName || camp.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 bg-slate-200"
                    onError={(e) => handleImageError(e, 'campaign')}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Status Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold shadow-md ${statusColors[camp.status] || 'bg-slate-700 text-white'}`}>
                      {camp.status}
                    </span>
                  </div>

                  {/* Publish Toggle Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePublishCampaign(camp.id);
                    }}
                    title={camp.isPublished ? "Published on Mobile App" : "Hidden from Mobile App"}
                    className={`absolute top-3 right-3 p-1.5 rounded-full backdrop-blur-md transition-all shadow-md ${
                      camp.isPublished ? 'bg-emerald-500 text-white' : 'bg-slate-900/80 text-slate-300'
                    }`}
                  >
                    {camp.isPublished ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>

                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[10px] font-mono font-bold text-[#FDB515] uppercase tracking-wider">
                      {camp.id}
                    </span>
                    <h3 className="text-base font-extrabold text-white leading-snug line-clamp-1">
                      {camp.eventName || camp.name}
                    </h3>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-4 space-y-3">
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {camp.description}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#E63946]" />
                        <strong className="text-slate-800 line-clamp-1">{camp.location}</strong>
                      </span>
                      {camp.mapLink && (
                        <a
                          href={camp.mapLink}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] text-[#0F4C81] hover:underline font-semibold flex items-center gap-0.5"
                        >
                          Map <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 pt-1">
                      <Calendar className="w-3.5 h-3.5 text-[#FDB515]" />
                      <span>{formatDateDMY(camp.startDate)} to {formatDateDMY(camp.endDate)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setViewingCampaign(camp)}
                  className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-[#0F4C81]" />
                  
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(`/campaigns/edit/${camp.id}`)}
                    className="p-1.5 text-slate-600 hover:text-[#0F4C81] hover:bg-slate-200/60 rounded-lg transition-colors"
                    title="Edit Campaign"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteCampaign(camp.id)}
                    className="p-1.5 text-slate-400 hover:text-[#E63946] hover:bg-red-100/60 rounded-lg transition-colors"
                    title="Delete Campaign"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* View Campaign Modal (Modal Popup) */}
      {viewingCampaign && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            
            {/* Modal Cover Image */}
            <div className="relative h-56 sm:h-64 w-full bg-slate-900 shrink-0">
              <img
                src={viewingCampaign.banner}
                alt={viewingCampaign.eventName || viewingCampaign.name}
                className="w-full h-full object-cover"
                onError={(e) => handleImageError(e, 'campaign')}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              
              {/* Close Button */}
              <button
                onClick={() => setViewingCampaign(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/80 text-white rounded-full transition-colors shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-extrabold shadow-md ${statusColors[viewingCampaign.status] || 'bg-slate-700 text-white'}`}>
                  {viewingCampaign.status}
                </span>
              </div>

              {/* Title & Code Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs font-mono font-bold text-[#FDB515] uppercase tracking-wider">
                  {viewingCampaign.id}
                </span>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight mt-0.5">
                  {viewingCampaign.eventName || viewingCampaign.name}
                </h2>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800 text-sm">
              
              {/* Meta Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs">
                {/* Location */}
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E63946] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 font-bold uppercase block text-[10px]">Location</span>
                    <strong className="text-slate-900 text-sm">{viewingCampaign.location || 'N/A'}</strong>
                    {viewingCampaign.mapLink && (
                      <a
                        href={viewingCampaign.mapLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#0F4C81] hover:underline font-bold block mt-0.5 text-[11px] flex items-center gap-1"
                      >
                        View Google Map <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Organizer */}
                <div className="flex items-start gap-2.5">
                  <Building className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 font-bold uppercase block text-[10px]">Organizer</span>
                    <strong className="text-slate-900 text-sm">{viewingCampaign.organizer || 'Anbu Suzh Ulagu Foundation'}</strong>
                  </div>
                </div>

                {/* Start Date & Time */}
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 font-bold uppercase block text-[10px]">Start Date & Time</span>
                    <strong className="text-slate-900">{formatDateTime(viewingCampaign.startDateTime || viewingCampaign.startDate)}</strong>
                  </div>
                </div>

                {/* End Date & Time */}
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 font-bold uppercase block text-[10px]">End Date & Time</span>
                    <strong className="text-slate-900">{formatDateTime(viewingCampaign.endDateTime || viewingCampaign.endDate)}</strong>
                  </div>
                </div>

                {/* Contact Person & Number */}
                {(viewingCampaign.contactPerson || viewingCampaign.contactNumber) && (
                  <div className="sm:col-span-2 flex items-start gap-2.5 pt-2 border-t border-slate-200">
                    <User className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400 font-bold uppercase block text-[10px]">Contact Person & Number</span>
                      <strong className="text-slate-900">
                        {viewingCampaign.contactPerson || 'N/A'} • {viewingCampaign.contactNumber || 'N/A'}
                      </strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Description (Formatted up to 30 lines) */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                  Event Description
                </h4>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-slate-700 leading-relaxed max-h-[300px] overflow-y-auto whitespace-pre-line font-medium text-xs sm:text-sm">
                  {viewingCampaign.description || 'No detailed description provided.'}
                </div>
              </div>

              {/* Event Photos (Multi Photo Gallery) */}
              {viewingCampaign.gallery && viewingCampaign.gallery.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Images className="w-4 h-4 text-[#E63946]" />
                    <span>Event Photos ({viewingCampaign.gallery.length})</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {viewingCampaign.gallery.map((img, idx) => (
                      <div key={idx} className="h-28 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs">
                        <img src={img} alt={`Event Photo ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Status: <strong className="text-slate-900">{viewingCampaign.status}</strong>
              </span>
              <button
                onClick={() => setViewingCampaign(null)}
                className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold text-xs shadow-md transition-colors"
              >
                Close View
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
