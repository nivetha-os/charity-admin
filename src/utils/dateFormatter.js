/**
 * Utility function to convert 24-hour time string ("18:00" or "14:30" or "09:15:00" or "1:45")
 * to 12-hour AM/PM string ("06:00 PM", "02:30 PM", "09:15 AM", "01:45 AM")
 */
export const formatTime12h = (timeStr) => {
  if (!timeStr || timeStr === 'N/A') return 'N/A';
  const str = String(timeStr).trim();
  if (str.toUpperCase().includes('AM') || str.toUpperCase().includes('PM')) {
    return str;
  }
  const match = str.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/);
  if (!match) return timeStr;
  
  let hours = parseInt(match[1], 10);
  const minutes = match[2];
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // '0' becomes '12'
  const strHours = hours < 10 ? `0${hours}` : `${hours}`;
  return `${strHours}:${minutes} ${ampm}`;
};

/**
 * Utility function to format dates as DD-MM-YYYY (d-m-y) with 12-hour AM/PM time
 * Example: "2026-07-22 14:32" -> "22-07-2026 02:32 PM"
 * Example: "2026-07-11 10:15" -> "11-07-2026 10:15 AM"
 * Example: "2026-07-22" -> "22-07-2026"
 * Example: "22-07-2026" -> "22-07-2026"
 */
export const formatDateDMY = (dateStr) => {
  if (!dateStr || dateStr === 'N/A') return 'N/A';
  
  try {
    const raw = String(dateStr).trim().replace('T ', ' ').replace('T', ' ');
    if (raw.includes(' ')) {
      const parts = raw.split(' ');
      const datePart = parts[0];
      const timePart = parts.slice(1).join(' ').trim();

      const dParts = datePart.split('-');
      let formattedDate = datePart;
      if (dParts.length === 3 && dParts[0].length === 4) {
        formattedDate = `${dParts[2]}-${dParts[1]}-${dParts[0]}`;
      }
      if (!timePart) return formattedDate;
      const formattedTime = formatTime12h(timePart);
      return `${formattedDate} ${formattedTime}`;
    }

    const dParts = raw.split('-');
    if (dParts.length === 3 && dParts[0].length === 4) {
      return `${dParts[2]}-${dParts[1]}-${dParts[0]}`;
    }
    return dateStr;
  } catch (err) {
    return dateStr;
  }
};

/**
 * Utility function to format datetime with 'at' connector and 12-hour AM/PM format
 * Example: "2026-08-01T18:00" -> "01-08-2026 at 06:00 PM"
 * Example: "2026-08-01T09:00" -> "01-08-2026 at 09:00 AM"
 */
export const formatDateTime12h = (dtStr) => {
  if (!dtStr || dtStr === 'N/A') return 'N/A';
  try {
    const raw = String(dtStr).trim().replace('T ', ' ').replace('T', ' ');
    if (!raw.includes(' ')) return formatDateDMY(raw);

    const parts = raw.split(' ');
    const datePart = parts[0];
    const timePart = parts.slice(1).join(' ').trim();

    const dParts = datePart.split('-');
    let formattedDate = datePart;
    if (dParts.length === 3 && dParts[0].length === 4) {
      formattedDate = `${dParts[2]}-${dParts[1]}-${dParts[0]}`;
    }
    if (!timePart) return formattedDate;
    const formattedTime = formatTime12h(timePart);
    return `${formattedDate} at ${formattedTime}`;
  } catch (err) {
    return dtStr;
  }
};


