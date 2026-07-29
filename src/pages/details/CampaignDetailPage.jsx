import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/imageFallback';
import { formatDateDMY, formatDateTime12h } from '../../utils/dateFormatter';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  MapPin,
  ExternalLink,
  Building,
  Clock,
  User,
  Images,
  Users,
  UserCheck,
  Calendar,
  Phone,
  FileText
} from 'lucide-react';

export const CampaignDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { campaigns, deleteCampaign, togglePublishCampaign } = useApp();
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'volunteers' | 'participants'

  const campaign = campaigns.find(c => c.id === id);

  const [volunteersList, setVolunteersList] = useState(campaign?.volunteers || []);
  const [participantsList, setParticipantsList] = useState(campaign?.participants || []);

  // Update local list state if campaign changes
  React.useEffect(() => {
    if (campaign) {
      setVolunteersList(campaign.volunteers || []);
      setParticipantsList(campaign.participants || []);
    }
  }, [campaign]);

  const toggleVolunteerStatus = (targetIdx) => {
    setVolunteersList(prev => prev.map((vol, idx) => {
      if (idx === targetIdx) {
        const current = vol.status || 'Approved';
        const nextStatus = current === 'Approved' ? 'Pending' : 'Approved';
        return { ...vol, status: nextStatus };
      }
      return vol;
    }));
  };

  const toggleParticipantStatus = (targetIdx) => {
    setParticipantsList(prev => prev.map((part, idx) => {
      if (idx === targetIdx) {
        const current = part.status || 'Attended';
        const nextStatus = current === 'Attended' ? 'Registered' : 'Attended';
        return { ...part, status: nextStatus };
      }
      return part;
    }));
  };

  if (!campaign) {
    return (
      <div className="w-full p-12 text-center brand-card space-y-4">
        <h3 className="text-xl font-bold text-slate-900">Campaign Not Found</h3>
        <p className="text-sm text-slate-500">No campaign matching ID "{id}".</p>
        <Link
          to="/campaigns"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#E63946] text-white rounded-xl font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Campaigns
        </Link>
      </div>
    );
  }

  const statusColors = {
    Active: 'bg-emerald-500 text-white',
    Upcoming: 'bg-[#FDB515] text-slate-950',
    Completed: 'bg-[#0F4C81] text-white',
    Cancelled: 'bg-red-500 text-white'
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this campaign?')) {
      deleteCampaign(campaign.id);
      navigate('/campaigns');
    }
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Top Header Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/campaigns"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-[#0F4C81] uppercase tracking-wider">
                {campaign.id}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${statusColors[campaign.status] || 'bg-slate-700 text-white'}`}>
                {campaign.status}
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {campaign.eventName || campaign.name}
            </h2>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => togglePublishCampaign(campaign.id)}
            className={`px-4 py-2 rounded-xl font-bold text-xs shadow-xs flex items-center gap-2 transition-all ${
              campaign.isPublished
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200'
                : 'bg-slate-800 text-white hover:bg-slate-900'
            }`}
          >
            {campaign.isPublished ? (
              <>
                <Eye className="w-4 h-4 text-emerald-600" />
                <span>Published on App</span>
              </>
            ) : (
              <>
                <EyeOff className="w-4 h-4 text-slate-400" />
                <span>Hidden from App</span>
              </>
            )}
          </button>

          <button
            onClick={() => navigate(`/campaigns/edit/${campaign.id}`)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs shadow-md flex items-center gap-2 transition-all"
          >
            <Edit className="w-4 h-4 text-[#FDB515]" />
            <span>Edit Campaign</span>
          </button>

          <button
            onClick={handleDelete}
            className="p-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-xl transition-all"
            title="Delete Campaign"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Campaign Cover Image Card */}
      <div className="brand-card overflow-hidden">
        <div className="relative h-64 sm:h-80 w-full bg-slate-900">
          <img
            src={campaign.banner}
            alt={campaign.eventName || campaign.name}
            className="w-full h-full object-cover"
            onError={(e) => handleImageError(e, 'campaign')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
            <span className="text-xs font-mono font-bold text-[#FDB515] uppercase tracking-wider">
              Category: {campaign.category || 'General'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              {campaign.eventName || campaign.name}
            </h1>
          </div>
        </div>
      </div>

      {/* 3 Main View Tabs Bar */}
      <div className="brand-card p-2 bg-slate-100/90 border border-slate-200 rounded-2xl flex flex-wrap items-center gap-2">
        <button
          onClick={() => setActiveTab('details')}
          className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'details'
              ? 'bg-white text-[#0F4C81] shadow-md border border-slate-200'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
          }`}
        >
          <FileText className="w-4 h-4 text-[#0F4C81]" />
          <span>Campaign Details</span>
        </button>

        <button
          onClick={() => setActiveTab('volunteers')}
          className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'volunteers'
              ? 'bg-white text-[#E63946] shadow-md border border-slate-200'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
          }`}
        >
          <Users className="w-4 h-4 text-[#E63946]" />
          <span>Volunteer List </span>
        </button>

        <button
          onClick={() => setActiveTab('participants')}
          className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'participants'
              ? 'bg-white text-[#E63946] shadow-md border border-slate-200'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
          }`}
        >
          <UserCheck className="w-4 h-4 text-[#E63946]" />
          <span>Participant List </span>
        </button>
      </div>

      {/* TAB 1: Campaign Details Content */}
      {activeTab === 'details' && (
        <div className="space-y-6">
          {/* Key Info Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Location Card */}
            <div className="brand-card p-5 flex items-start gap-3">
              <div className="p-3 bg-red-50 text-[#E63946] rounded-2xl border border-red-100 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Location</span>
                <strong className="text-sm font-bold text-slate-900 block leading-snug">{campaign.location || 'N/A'}</strong>
                {campaign.mapLink && (
                  <a
                    href={campaign.mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-[#0F4C81] hover:underline font-bold inline-flex items-center gap-1 mt-1"
                  >
                    Google Map <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Organizer Card */}
            <div className="brand-card p-5 flex items-start gap-3">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-100 shrink-0">
                <Building className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Organizer</span>
                <strong className="text-sm font-bold text-slate-900 block leading-snug">{campaign.organizer || 'Anbu Suzh Ulagu Foundation'}</strong>
              </div>
            </div>

            {/* Start Date & Time Card */}
            <div className="brand-card p-5 flex items-start gap-3">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Start Date & Time</span>
                <strong className="text-sm font-bold text-slate-900 block leading-snug">{formatDateTime12h(campaign.startDateTime || campaign.startDate)}</strong>
              </div>
            </div>

            {/* End Date & Time Card */}
            <div className="brand-card p-5 flex items-start gap-3">
              <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100 shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">End Date & Time</span>
                <strong className="text-sm font-bold text-slate-900 block leading-snug">{formatDateTime12h(campaign.endDateTime || campaign.endDate)}</strong>
              </div>
            </div>
          </div>

          {/* Contact Person Bar */}
          {(campaign.contactPerson || campaign.contactNumber) && (
            <div className="brand-card p-5 flex items-center gap-3 bg-amber-50/50 border border-amber-200/60">
              <div className="p-2.5 bg-amber-100 text-amber-800 rounded-xl shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-amber-900 uppercase tracking-wider block">Contact Coordinator</span>
                <span className="text-sm font-bold text-slate-900">
                  {campaign.contactPerson || 'N/A'} {campaign.contactNumber ? `• ${campaign.contactNumber}` : ''}
                </span>
              </div>
            </div>
          )}

          {/* Event Description */}
          <div className="brand-card p-6 space-y-3">
            <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <span>Event Description</span>
            </h3>
            <div className="text-slate-700 leading-relaxed whitespace-pre-line text-sm font-medium bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
              {campaign.description || 'No detailed description provided for this campaign.'}
            </div>
          </div>

          {/* Event Photos Section (Gallery Grid) */}
          {campaign.gallery && campaign.gallery.length > 0 && (
            <div className="brand-card p-6 space-y-4">
              <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                <Images className="w-4 h-4 text-[#E63946]" />
                <span>Event Photos</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {campaign.gallery.map((img, idx) => (
                  <div key={idx} className="h-36 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs group">
                    <img
                      src={img}
                      alt={`Event Photo ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Volunteer List Content */}
      {activeTab === 'volunteers' && (
        <div className="brand-card p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4 text-[#E63946]" />
              <span>Volunteer List</span>
            </h3>
          </div>

          {(!volunteersList || volunteersList.length === 0) ? (
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200/80 text-center text-xs text-slate-500 font-semibold">
              No volunteers registered for this campaign yet.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#E63946] text-white text-[11px] font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-4 text-center w-16 rounded-l-xl">S.NO</th>
                    <th className="py-3.5 px-4">NAME</th>
                    <th className="py-3.5 px-4">PHONE NUMBER</th>
                    <th className="py-3.5 px-4 rounded-r-xl">DATE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                  {volunteersList.map((vol, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 text-center font-mono font-bold text-slate-500">
                        {vol.sNo || idx + 1}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900 flex items-center gap-2.5">
                       <div className="w-7 h-7 rounded-full bg-rose-50 text-[#E63946] border border-rose-200 flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                          {(vol.name || 'V').charAt(0).toUpperCase()}
                        </div>
                        <span>{vol.name}</span>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-600">
                        {vol.phone || vol.phoneNumber || 'N/A'}
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-medium">
                        {formatDateDMY(vol.date)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Participant List Content */}
      {activeTab === 'participants' && (
        <div className="brand-card p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#E63946]" />
              <span>Participant List</span>
            </h3>
          </div>

          {(!participantsList || participantsList.length === 0) ? (
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200/80 text-center text-xs text-slate-500 font-semibold">
              No participants registered for this campaign yet.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#E63946] text-white text-[11px] font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-4 text-center w-16 rounded-l-xl">S.NO</th>
                    <th className="py-3.5 px-4">NAME</th>
                    <th className="py-3.5 px-4">PHONE NUMBER</th>
                    <th className="py-3.5 px-4 rounded-r-xl">DATE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                  {participantsList.map((part, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 text-center font-mono font-bold text-slate-500">
                        {part.sNo || idx + 1}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900 flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-rose-50 text-[#E63946] border border-rose-200 flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                          {(part.name || 'P').charAt(0).toUpperCase()}
                        </div>
                        <span>{part.name}</span>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-600">
                        {part.phone || part.phoneNumber || 'N/A'}
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-medium">
                        {formatDateDMY(part.date)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
