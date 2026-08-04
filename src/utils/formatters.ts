export function formatNumber(val?: number): string {
  if (val === undefined || val === null || isNaN(val)) return '0';
  return new Intl.NumberFormat('en-US').format(val);
}

export function formatPercentage(val?: number): string {
  if (val === undefined || val === null || isNaN(val)) return '0.0%';
  // If backend returns fractional rate <= 1 (e.g. 0.45), multiply by 100
  // If backend returns direct percentage (e.g. 45.5 or 115.38), display as is
  let percent = val;
  if (val > 0 && val <= 1) {
    percent = val * 100;
  }
  return `${percent.toFixed(1)}%`;
}

export function formatDate(dateVal?: string | number): string {
  if (!dateVal) return 'N/A';
  try {
    let date: Date;
    if (typeof dateVal === 'number') {
      // Check if unix timestamp in seconds
      date = new Date(dateVal < 10000000000 ? dateVal * 1000 : dateVal);
    } else {
      date = new Date(dateVal);
    }
    if (isNaN(date.getTime())) return String(dateVal);
    
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return String(dateVal);
  }
}

export function truncateText(str?: string, maxLength: number = 30): string {
  if (!str) return '—';
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '…';
}
