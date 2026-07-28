/**
 * Utility function to format dates as DD-MM-YYYY (D-M-Y) with 12-hour AM/PM time
 * Example: "2026-07-22 14:32" -> "22-07-2026 02:32 PM"
 * Example: "2026-07-11 10:15" -> "11-07-2026 10:15 AM"
 * Example: "2026-07-22" -> "22-07-2026"
 */
export const formatDateDMY = (dateStr) => {
  if (!dateStr || dateStr === 'N/A') return 'N/A';
  
  try {
    const [datePart, ...timeParts] = dateStr.trim().split(' ');
    const parts = datePart.split('-');
    
    let formattedDate = dateStr;
    if (parts.length === 3 && parts[0].length === 4) {
      formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
    }

    if (timeParts.length > 0) {
      const timeStr = timeParts.join(' ');
      const timeMatch = timeStr.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/);
      if (timeMatch) {
        let hours = parseInt(timeMatch[1], 10);
        const minutes = timeMatch[2];
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // '0' becomes '12'
        const strHours = hours < 10 ? `0${hours}` : hours;
        return `${formattedDate} ${strHours}:${minutes} ${ampm}`;
      }
      return `${formattedDate} ${timeStr}`;
    }
    return formattedDate;
  } catch (err) {
    return dateStr;
  }
};
