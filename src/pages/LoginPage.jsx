import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { handleImageError } from '../utils/imageFallback';

import { Heart, Lock, Mail, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export const LoginPage = () => {
  const { login } = useApp();
  const [email, setEmail] = useState('admin@anbusuzhulagu.org');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!email.trim()) newErrors.email = 'Validation msg: Email Address is required';
    if (!password.trim()) newErrors.password = 'Validation msg: Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      login(email, password);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* Background Glow Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-[#E63946]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-[#FDB515]/15 blur-3xl pointer-events-none" />

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-slate-100 grid lg:grid-cols-12 overflow-hidden z-10">
        
        {/* Left Side: Branding & App Showcase */}
        <div className="lg:col-span-6 bg-gradient-to-br from-[#111827] via-[#1a2336] to-[#0F4C81] p-8 lg:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 w-64 h-64 bg-[#E63946]/20 rounded-full blur-2xl" />

          <div>
            {/* Logo */}
            <div className="flex items-center gap-3.5 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-white p-1.5 shadow-xl flex items-center justify-center border border-white/20">
                <img
                  src="/logo.png"
                  alt="Anbu Suzh Ulagu"
                  className="w-full h-full object-contain"
                  onError={(e) => handleImageError(e, 'logo')}
                />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight text-white flex items-center gap-2">
                  Anbu Suzh Ulagu
                  <Sparkles className="w-4 h-4 text-[#FDB515]" />
                </h1>
                <p className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                  Admin Dashboard Portal
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-semibold text-[#FDB515]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Authorized Administrative Access Only</span>
              </div>
              <h2 className="text-3xl font-black tracking-tight text-white leading-tight">
                Empowering Charity & Transparent Giving
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Manage cause categories, track public campaigns, oversee beneficiary emergency requests, and handle donor contributions in real-time.
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3 pt-8 border-t border-white/10 mt-8">
            <div>
              <p className="text-xl font-extrabold text-[#FDB515]">100%</p>
              <p className="text-[10px] text-slate-300 font-medium">Verified Causes</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-emerald-400">24/7</p>
              <p className="text-[10px] text-slate-300 font-medium">Live Audit</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-sky-400">98.4%</p>
              <p className="text-[10px] text-slate-300 font-medium">Success Rate</p>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-center bg-white">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-8">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Admin Sign In
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Enter your credentials to access the charity management dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                  Admin Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: null });
                    }}
                    className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border ${errors.email ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:ring-2 focus:ring-[#E63946]/20'} rounded-xl text-sm font-medium focus:bg-white outline-none transition-all`}
                    placeholder="admin@anbusuzhulagu.org"
                  />
                </div>
                {errors.email && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({ ...errors, password: null });
                    }}
                    className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border ${errors.password ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:ring-2 focus:ring-[#E63946]/20'} rounded-xl text-sm font-medium focus:bg-white outline-none transition-all`}
                    placeholder="••••••••••••"
                  />
                </div>
                {errors.password && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.password}</p>}
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-[#E63946] focus:ring-[#E63946]" />
                  <span>Remember session</span>
                </label>
                <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-[#E63946] font-semibold hover:underline">
                  Forgot Password?
                </a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#E63946] to-[#d62839] hover:from-[#d62839] hover:to-[#c01f2f] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#E63946]/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70"
              >
                {loading ? (
                  <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Access Note */}
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                Demo Credentials Pre-filled for Instant Access
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
