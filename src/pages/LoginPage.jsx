import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { handleImageError } from '../utils/imageFallback';
import { Phone, Eye, EyeOff, AlertCircle } from 'lucide-react';

export const LoginPage = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [remember] = useState(true);
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');

  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    if (errors.pin) setErrors({ ...errors, pin: null });
    setAuthError('');

    if (digit && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        inputRefs[index - 1].current?.focus();
      }
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (pastedData) {
      const digits = pastedData.split('');
      const newOtp = ['', '', '', ''];
      digits.forEach((d, idx) => {
        if (idx < 4) newOtp[idx] = d;
      });
      setOtp(newOtp);
      const nextFocus = Math.min(digits.length, 3);
      inputRefs[nextFocus].current?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const newErrors = {};

    const cleanMobile = mobileNumber.replace(/\D/g, '');
    if (!mobileNumber.trim()) {
      newErrors.mobileNumber = 'Phone Number is required';
    } else if (cleanMobile.length !== 10) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit phone number';
    }

    const pinCode = otp.join('');
    if (pinCode.length < 4) {
      newErrors.pin = 'Please enter complete 4-digit PIN';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = login(mobileNumber, pinCode, remember);
      setLoading(false);
      if (res.success) {
        navigate('/dashboard', { replace: true });
      } else {
        setAuthError(res.error || 'Authentication failed. Please check your Phone Number and PIN.');
      }
    }, 400);
  };

  const handleMobileChange = (e) => {
    // Strip non-digits and limit length to max 10 digits
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobileNumber(digitsOnly);
    if (errors.mobileNumber) setErrors({ ...errors, mobileNumber: null });
    setAuthError('');
  };

  return (
    <div className="min-h-screen bg-[#111827] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-[#E63946]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-[#0F4C81]/15 blur-3xl pointer-events-none" />

      {/* Centered Sign In Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 sm:p-10 z-10 space-y-6">
        
        {/* Top Centered Logo */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-200 p-2.5 flex items-center justify-center shadow-xs">
            <img
              src="/logo.png"
              alt="Anbu Suzh Ulagu"
              className="w-full h-full object-contain"
              onError={(e) => handleImageError(e, 'logo')}
            />
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Sign In
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Enter Your Phone Number and PIN to Continue
            </p>
          </div>
        </div>

        {/* Error Alert */}
        {authError && (
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-semibold flex items-start gap-2.5 animate-in fade-in">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{authError}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5 text-left">
          
          {/* 1. Phone Number */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={mobileNumber}
                onChange={handleMobileChange}
                className={`w-full pl-10 pr-4 py-3 bg-slate-50 border ${errors.mobileNumber ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:ring-2 focus:ring-[#E63946]/20'} rounded-xl text-sm font-medium focus:bg-white outline-none transition-all`}
                placeholder="Enter 10-digit Phone Number"
              />
            </div>
            {errors.mobileNumber && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.mobileNumber}</p>}
          </div>

          {/* 2. OTP Style PIN Input with Inline Eye Toggle */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
              PIN
            </label>

            <div className="flex items-center gap-2" onPaste={handleOtpPaste}>
              <div className="grid grid-cols-4 gap-2.5 flex-1">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={inputRefs[index]}
                    type={showPin ? 'text' : 'password'}
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    className={`w-full h-12 sm:h-14 text-center text-xl font-mono font-black rounded-xl bg-slate-50 border ${
                      errors.pin
                        ? 'border-red-500 bg-red-50/20'
                        : digit
                        ? 'border-[#E63946] bg-white ring-2 ring-[#E63946]/10'
                        : 'border-slate-200 focus:border-[#E63946] focus:ring-2 focus:ring-[#E63946]/20'
                    } outline-none transition-all shadow-xs`}
                  />
                ))}
              </div>

              {/* Inline Show / Hide Eye Icon */}
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="p-3 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition-colors shrink-0"
                title={showPin ? 'Hide PIN' : 'Show PIN'}
              >
                {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.pin && <p className="text-xs font-semibold text-[#E63946] mt-1.5">{errors.pin}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-[#E63946] to-[#d62839] hover:from-[#d62839] hover:to-[#c01f2f] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#E63946]/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 mt-4"
          >
            {loading ? (
              <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        {/* Card Footer */}
        <div className="pt-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400 font-medium">
            Powered by <strong className="text-slate-700 font-bold">Anbu Suzh Ulagu</strong>
          </p>
        </div>

      </div>
    </div>
  );
};


