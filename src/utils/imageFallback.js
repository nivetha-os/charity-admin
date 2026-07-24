// Bulletproof SVG Placeholder Fallbacks for Charity Admin Platform
// Ensures every image occurs without fail across all browsers and offline environments

export const FALLBACK_IMAGES = {
  category: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><rect width='400' height='300' fill='%230F4C81'/><circle cx='200' cy='130' r='60' fill='%23E63946'/><path d='M200 95 C180 70 140 100 200 155 C260 100 220 70 200 95 Z' fill='%23FFFFFF'/><text x='200' y='230' font-family='Arial, sans-serif' font-weight='bold' font-size='20' fill='%23FDB515' text-anchor='middle'>Anbu Suzh Ulagu Cause</text></svg>",
  
  campaign: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'><rect width='800' height='450' fill='%23111827'/><rect x='40' y='40' width='720' height='370' rx='20' fill='%230F4C81' opacity='0.4'/><circle cx='400' cy='200' r='80' fill='%23E63946'/><path d='M400 150 C370 110 310 150 400 230 C490 150 430 110 400 150 Z' fill='%23FDB515'/><text x='400' y='330' font-family='Arial, sans-serif' font-weight='900' font-size='28' fill='%23FFFFFF' text-anchor='middle'>Awareness Campaign Drive</text></svg>",

  project: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'><rect width='800' height='450' fill='%231E293B'/><path d='M0 300 Q200 200 400 300 T800 300 L800 450 L0 450 Z' fill='%23E63946' opacity='0.3'/><circle cx='400' cy='180' r='75' fill='%23FDB515'/><path d='M400 140 C375 105 320 145 400 215 C480 145 425 105 400 140 Z' fill='%23E63946'/><text x='400' y='340' font-family='Arial, sans-serif' font-weight='800' font-size='24' fill='%23FFFFFF' text-anchor='middle'>Charity Relief Project</text></svg>",

  avatar: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' rx='100' fill='%230F4C81'/><circle cx='100' cy='80' r='35' fill='%23FDB515'/><path d='M40 170 C40 120 160 120 160 170 Z' fill='%23E63946'/></svg>",

  logo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' rx='30' fill='%23FFFFFF'/><path d='M100 40 C75 10 30 50 100 120 C170 50 125 10 100 40 Z' fill='%23E63946'/><path d='M30 110 Q100 180 170 110 Q100 150 30 110 Z' fill='%23FDB515'/></svg>"
};

export const handleImageError = (e, type = 'category') => {
  e.target.onerror = null; // Prevents infinite loop
  e.target.src = FALLBACK_IMAGES[type] || FALLBACK_IMAGES.category;
};
