const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function getDateParts(date, timeZone) {
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  };
  if (timeZone) {
    options.timeZone = timeZone;
  }

  const parts = new Intl.DateTimeFormat('en-GB', options).formatToParts(date);
  const map = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = part.value;
    }
  }

  const hour = Number(map.hour) === 24 ? 0 : Number(map.hour);
  const minute = Number(map.minute);
  const dayIndex = DAY_NAMES.indexOf(map.weekday);

  return {
    dayIndex: dayIndex >= 0 ? dayIndex : date.getDay(),
    weekday: map.weekday || DAY_NAMES[date.getDay()],
    hour,
    minute,
    minutesOfDay: hour * 60 + minute,
    isoDate: `${map.year}-${map.month}-${map.day}`,
  };
}

export function parseTimeToMinutes(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return null;
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

export function formatTime12h(timeStr) {
  const mins = parseTimeToMinutes(timeStr);
  if (mins === null) return timeStr;
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const period = h24 >= 12 ? 'pm' : 'am';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return m === 0 ? `${h12} ${period}` : `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function getCafeNow(timeZone) {
  try {
    return getDateParts(new Date(), timeZone);
  } catch {
    return getDateParts(new Date(), undefined);
  }
}

export function getTodayIsoDate(timeZone) {
  return getCafeNow(timeZone).isoDate;
}

export function formatClockNow(timeZone) {
  const { hour, minute } = getCafeNow(timeZone);
  const period = hour >= 12 ? 'pm' : 'am';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  let zoneSuffix = '';
  if (timeZone) {
    try {
      const tzPart = new Intl.DateTimeFormat('en-GB', {
        timeZone,
        timeZoneName: 'short',
      })
        .formatToParts(new Date())
        .find((part) => part.type === 'timeZoneName');
      if (tzPart?.value) {
        const cleanZone = tzPart.value === 'GMT+5:30' ? 'IST' : tzPart.value;
        zoneSuffix = ` ${cleanZone}`;
      }
    } catch {
      zoneSuffix = '';
    }
  }
  return `${h12}:${String(minute).padStart(2, '0')} ${period}${zoneSuffix}`;
}

export function getDefaultMenuTab(timeZone) {
  const { hour } = getCafeNow(timeZone);
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
}

export function getScheduleForDate(hours, isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const [y, m, d] = isoDate.split('-').map(Number);
  const dayIndex = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return hours.find((entry) => entry.dayIndex === dayIndex) || null;
}

export function hasConfiguredHours(hours) {
  return hours.some((entry) => entry.closed || (entry.open && entry.close));
}

export function getOpenStatus(hours, timeZone) {
  if (!hasConfiguredHours(hours)) {
    return {
      isOpen: null,
      label: 'Hours: [OPENING HOURS]',
      detail: timeZone ? null : 'Set time zone and hours in cafe.js',
    };
  }

  const now = getCafeNow(timeZone);
  const todayEntry = hours.find((entry) => entry.dayIndex === now.dayIndex);

  if (todayEntry && !todayEntry.closed && todayEntry.open && todayEntry.close) {
    const openMins = parseTimeToMinutes(todayEntry.open);
    const closeMins = parseTimeToMinutes(todayEntry.close);
    if (openMins !== null && closeMins !== null) {
      if (now.minutesOfDay >= openMins && now.minutesOfDay < closeMins) {
        return {
          isOpen: true,
          label: `Open now, until ${formatTime12h(todayEntry.close)}`,
          detail: null,
        };
      }
      if (now.minutesOfDay < openMins) {
        return {
          isOpen: false,
          label: `Closed now, opens at ${formatTime12h(todayEntry.open)}`,
          detail: null,
        };
      }
    }
  }

  // Look ahead up to 7 days for next opening time.
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextIdx = (now.dayIndex + offset) % 7;
    const entry = hours.find((item) => item.dayIndex === nextIdx);
    if (entry && !entry.closed && entry.open) {
      const dayLabel = offset === 1 ? 'tomorrow' : entry.day;
      return {
        isOpen: false,
        label: `Closed now, opens ${dayLabel} at ${formatTime12h(entry.open)}`,
        detail: null,
      };
    }
  }

  return {
    isOpen: false,
    label: 'Closed today',
    detail: null,
  };
}
