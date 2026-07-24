import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { handleImageError } from '../utils/imageFallback';

import {
  Plus,
  Search,
  Calendar,
  MapPin,
  ExternalLink,
  Edit,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react';

export const CampaignPage = () => {
  const navigate = useNavigate();
  const { campaigns, categories, deleteCampaign, togglePublishCampaign } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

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

  return (
    <div className="space-y-6 pb-12">
      {/* Page Title & Action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Campaign Management
          </h2>
          <p className="text-sm font-semibold text-slate-500">
            Create and manage public awareness drives, community events, and fundraising campaigns.
          </p>
        </div>

        <button
          onClick={() => navigate('/campaigns/new')}
          className="px-4 py-2.5 bg-gradient-to-r from-[#E63946] to-[#d62839] hover:from-[#d62839] hover:to-[#c01f2f] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#E63946]/20 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>Create New Campaign</span>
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
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#E63946] outline-none text-slate-800"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#E63946] outline-none text-slate-800"
          >
            <option value="All">All Categories</option>
            {categories.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCampaigns.length === 0 ? (
          <div className="col-span-full brand-card p-12 text-center text-slate-500">
            No campaigns matching filters. Click "Create New Campaign" to add one!
          </div>
        ) : (
          filteredCampaigns.map((camp) => (
            <div key={camp.id} className="brand-card overflow-hidden flex flex-col justify-between group">
              <div>
                {/* Banner Header */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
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
                    <span className="bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                      {camp.category}
                    </span>
                  </div>

                  {/* Publish Toggle Button */}
                  <button
                    onClick={() => togglePublishCampaign(camp.id)}
                    title={camp.isPublished ? "Published on Mobile App" : "Hidden from Mobile App"}
                    className={`absolute top-3 right-3 p-1.5 rounded-full backdrop-blur-md transition-all shadow-md ${
                      camp.isPublished ? 'bg-emerald-500 text-white' : 'bg-slate-900/80 text-slate-300'
                    }`}
                  >
                    {camp.isPublished ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>

                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[10px] font-mono font-bold text-[#FDB515] uppercase tracking-wider">
                      {camp.id} • {camp.category}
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
                      <span>{camp.startDate} to {camp.endDate}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-semibold text-slate-400">
                  {camp.isPublished ? 'App Visible' : 'App Hidden'}
                </span>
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
    </div>
  );
};
