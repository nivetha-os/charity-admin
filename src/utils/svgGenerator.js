/**
 * Utility functions for generating downloadable SVG cards & vouchers
 */

export const triggerSvgDownload = (filename, svgString) => {
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const generateUserCardSvg = (user) => {
  const statusBg = user.status === 'Active' ? '#10B981' : '#EF4444';
  const name = user.name || 'Donor Profile';
  const email = user.email || 'N/A';
  const mobile = user.mobile || 'N/A';
  const id = user.id || 'USR-000';
  const totalDonated = typeof user.totalDonated === 'number' ? `₹${user.totalDonated.toLocaleString('en-IN')}` : (user.totalDonated || '₹0');
  const count = user.donationsCount || 0;
  const cause = user.preferredCategory || 'General Cause';
  const regDate = user.registeredDate || 'N/A';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 350" width="600" height="350">
  <defs>
    <linearGradient id="headerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E63946"/>
      <stop offset="100%" stop-color="#B38E36"/>
    </linearGradient>
    <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#000000" flood-opacity="0.12"/>
    </filter>
  </defs>

  <!-- Background Card -->
  <rect x="10" y="10" width="580" height="330" rx="20" fill="#FFFFFF" filter="url(#shadow)" stroke="#E2E8F0" stroke-width="2"/>

  <!-- Top Decorative Header -->
  <path d="M 10 30 Q 10 10 30 10 L 570 10 Q 590 10 590 30 L 590 85 L 10 85 Z" fill="url(#headerGrad)"/>

  <!-- Header Title -->
  <text x="35" y="45" font-family="'Inter', sans-serif" font-weight="900" font-size="18" fill="#FFFFFF">ANBU SUZH ULAGU</text>
  <text x="35" y="65" font-family="'Inter', sans-serif" font-weight="600" font-size="12" fill="#FDB515" letter-spacing="1">OFFICIAL DONOR PROFILE BADGE</text>

  <rect x="470" y="32" width="90" height="26" rx="13" fill="#FFFFFF" opacity="0.2"/>
  <text x="515" y="49" font-family="'Inter', sans-serif" font-weight="800" font-size="12" fill="#FFFFFF" text-anchor="middle">${id}</text>

  <!-- Avatar & User Info -->
  <circle cx="65" cy="135" r="30" fill="#F1F5F9" stroke="#B38E36" stroke-width="3"/>
  <text x="65" y="142" font-family="'Inter', sans-serif" font-weight="900" font-size="22" fill="#E63946" text-anchor="middle">${name.charAt(0)}</text>

  <text x="110" y="130" font-family="'Inter', sans-serif" font-weight="900" font-size="20" fill="#0F172A">${name}</text>
  <text x="110" y="150" font-family="'Inter', sans-serif" font-weight="600" font-size="13" fill="#64748B">${email} • ${mobile}</text>

  <!-- Divider -->
  <line x1="35" y1="180" x2="565" y2="180" stroke="#F1F5F9" stroke-width="2"/>

  <!-- Details Grid -->
  <!-- Box 1: Total Donated -->
  <rect x="35" y="195" width="165" height="75" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="50" y="218" font-family="'Inter', sans-serif" font-weight="700" font-size="11" fill="#64748B">TOTAL CONTRIBUTED</text>
  <text x="50" y="248" font-family="'Inter', sans-serif" font-weight="900" font-size="20" fill="#10B981">${totalDonated}</text>

  <!-- Box 2: Total Donations -->
  <rect x="215" y="195" width="165" height="75" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="230" y="218" font-family="'Inter', sans-serif" font-weight="700" font-size="11" fill="#64748B">DONATIONS MADE</text>
  <text x="230" y="248" font-family="'Inter', sans-serif" font-weight="900" font-size="20" fill="#0F4C81">${count} Times</text>

  <!-- Box 3: Preferred Cause -->
  <rect x="395" y="195" width="170" height="75" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="410" y="218" font-family="'Inter', sans-serif" font-weight="700" font-size="11" fill="#64748B">PREFERRED CAUSE</text>
  <text x="410" y="248" font-family="'Inter', sans-serif" font-weight="800" font-size="14" fill="#B38E36">${cause}</text>

  <!-- Footer Info -->
  <text x="35" y="305" font-family="'Inter', sans-serif" font-weight="600" font-size="12" fill="#94A3B8">Registered Date: ${regDate}</text>

  <!-- Status Pill -->
  <rect x="475" y="288" width="90" height="24" rx="12" fill="${statusBg}"/>
  <text x="520" y="304" font-family="'Inter', sans-serif" font-weight="800" font-size="11" fill="#FFFFFF" text-anchor="middle">${user.status || 'Active'}</text>
</svg>`;
};

export const generateTransactionSvg = (txn) => {
  const statusColor = txn.status === 'Success' ? '#10B981' : txn.status === 'Pending' ? '#F59E0B' : '#EF4444';
  const txnId = txn.id || 'TXN-0000';
  const donor = txn.donorName || 'Anonymous Donor';
  const project = txn.targetTitle || 'Charity Fund';
  const amount = typeof txn.amount === 'number' ? `₹${txn.amount.toLocaleString('en-IN')}` : (txn.amount || '₹0');
  const method = txn.method || 'Online UPI';
  const date = txn.date || '2026-07-23';
  const time = txn.time || '12:00';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 420" width="650" height="420">
  <defs>
    <linearGradient id="txnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000000" flood-opacity="0.15"/>
    </filter>
  </defs>

  <!-- Outer Card -->
  <rect x="10" y="10" width="630" height="400" rx="20" fill="#FFFFFF" filter="url(#shadow)" stroke="#E2E8F0" stroke-width="2"/>

  <!-- Top Banner -->
  <path d="M 10 30 Q 10 10 30 10 L 620 10 Q 640 10 640 30 L 640 95 L 10 95 Z" fill="url(#txnGrad)"/>

  <!-- Logo text -->
  <text x="35" y="48" font-family="'Inter', sans-serif" font-weight="900" font-size="20" fill="#E63946">ANBU SUZH ULAGU</text>
  <text x="35" y="70" font-family="'Inter', sans-serif" font-weight="700" font-size="12" fill="#FDB515" letter-spacing="1.5">OFFICIAL DONATION RECEIPT VOUCHER</text>

  <!-- Txn Badge -->
  <rect x="470" y="35" width="145" height="34" rx="10" fill="#B38E36"/>
  <text x="542" y="57" font-family="'Inter', sans-serif" font-weight="900" font-size="13" fill="#FFFFFF" text-anchor="middle">${txnId}</text>

  <!-- Amount Display -->
  <rect x="35" y="115" width="580" height="75" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="60" y="145" font-family="'Inter', sans-serif" font-weight="700" font-size="12" fill="#64748B">DONATION AMOUNT</text>
  <text x="60" y="176" font-family="'Inter', sans-serif" font-weight="900" font-size="26" fill="#10B981">${amount}</text>

  <rect x="470" y="135" width="125" height="35" rx="10" fill="${statusColor}"/>
  <text x="532" y="157" font-family="'Inter', sans-serif" font-weight="900" font-size="14" fill="#FFFFFF" text-anchor="middle">${(txn.status || 'SUCCESS').toUpperCase()}</text>

  <!-- Details Grid -->
  <text x="35" y="225" font-family="'Inter', sans-serif" font-weight="700" font-size="12" fill="#64748B">DONOR NAME</text>
  <text x="35" y="248" font-family="'Inter', sans-serif" font-weight="800" font-size="16" fill="#0F172A">${donor}</text>

  <text x="330" y="225" font-family="'Inter', sans-serif" font-weight="700" font-size="12" fill="#64748B">PAYMENT METHOD</text>
  <text x="330" y="248" font-family="'Inter', sans-serif" font-weight="800" font-size="16" fill="#0F4C81">${method}</text>

  <line x1="35" y1="270" x2="615" y2="270" stroke="#F1F5F9" stroke-width="2"/>

  <text x="35" y="300" font-family="'Inter', sans-serif" font-weight="700" font-size="12" fill="#64748B">BENEFICIARY CAUSE / PROJECT</text>
  <text x="35" y="323" font-family="'Inter', sans-serif" font-weight="800" font-size="15" fill="#0F172A">${project}</text>

  <text x="330" y="300" font-family="'Inter', sans-serif" font-weight="700" font-size="12" fill="#64748B">TRANSACTION TIMESTAMP</text>
  <text x="330" y="323" font-family="'Inter', sans-serif" font-weight="800" font-size="15" fill="#475569">${date} • ${time}</text>

  <!-- Footer Verification -->
  <path d="M 10 365 L 640 365 L 640 390 Q 640 410 620 410 L 30 410 Q 10 410 10 390 Z" fill="#F8FAFC"/>
  <text x="35" y="392" font-family="'Inter', sans-serif" font-weight="600" font-size="11" fill="#94A3B8">Verified by Anbu Suzh Ulagu Companion Mobile App Server</text>
</svg>`;
};
