import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { useSectionReveal } from '../hooks/useSectionReveal.js';
import {
  formatTime12h,
  getScheduleForDate,
  getTodayIsoDate,
  hasConfiguredHours,
  parseTimeToMinutes,
} from '../utils/time.js';

const QUICK_GUEST_OPTIONS = ['1', '2', '3', '4', '5'];
const SUGGESTED_TIMES = ['09:30', '11:30', '13:30', '16:30', '18:30', '20:00'];
const FIELD_LABELS = {
  name: 'Name',
  phone: 'Phone number',
  date: 'Date',
  time: 'Time',
  guests: 'Number of guests',
};

export default function BookingSection({ cafe, preset }) {
  const todayIso = useMemo(() => getTodayIsoDate(cafe.timeZone), [cafe.timeZone]);
  const hoursConfigured = useMemo(() => hasConfiguredHours(cafe.hours), [cafe.hours]);
  const errorSummaryRef = useRef(null);
  const [sectionRef, visible] = useSectionReveal();

  const [values, setValues] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
  });
  const [presetNote, setPresetNote] = useState(null);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preset) return;
    setSubmittedData(null);
    setValues((prev) => ({
      ...prev,
      time: preset.time ?? prev.time,
      guests: preset.guests ?? prev.guests,
    }));
    setPresetNote(preset.note ?? null);
    setErrors((prev) => ({
      ...prev,
      ...(preset.time ? { time: undefined } : {}),
      ...(preset.guests ? { guests: undefined } : {}),
    }));
  }, [preset]);

  const selectedSchedule = useMemo(
    () => (values.date ? getScheduleForDate(cafe.hours, values.date) : null),
    [cafe.hours, values.date]
  );

  const availableTimeSlots = useMemo(() => {
    if (!hoursConfigured || !selectedSchedule) return SUGGESTED_TIMES;
    if (selectedSchedule.closed || !selectedSchedule.open || !selectedSchedule.close) {
      return [];
    }
    const openMins = parseTimeToMinutes(selectedSchedule.open);
    const closeMins = parseTimeToMinutes(selectedSchedule.close);
    return SUGGESTED_TIMES.filter((slot) => {
      const m = parseTimeToMinutes(slot);
      return m !== null && m >= openMins && m <= closeMins;
    });
  }, [hoursConfigured, selectedSchedule]);

  const timeHint = useMemo(() => {
    if (!hoursConfigured) {
      return 'Opening hours: [OPENING HOURS]';
    }
    if (!selectedSchedule) {
      return 'Pick a slot or enter a custom time';
    }
    if (selectedSchedule.closed || !selectedSchedule.open || !selectedSchedule.close) {
      return `${selectedSchedule.day}: closed`;
    }
    return `${selectedSchedule.day}: ${formatTime12h(selectedSchedule.open)} to ${formatTime12h(selectedSchedule.close)}`;
  }, [hoursConfigured, selectedSchedule]);

  const errorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg));

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field === 'time' || field === 'guests') {
      setPresetNote(null);
    }
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const selectQuickGuests = (count) => {
    setValues((prev) => ({ ...prev, guests: count }));
    setPresetNote(null);
    if (errors.guests) {
      setErrors((prev) => ({ ...prev, guests: undefined }));
    }
  };

  const selectQuickTime = (slot) => {
    setValues((prev) => ({ ...prev, time: slot }));
    setPresetNote(null);
    if (errors.time) {
      setErrors((prev) => ({ ...prev, time: undefined }));
    }
  };

  const focusField = (fieldKey) => {
    const el = document.getElementById(`booking-${fieldKey}`);
    if (el) {
      el.focus();
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Enter your full name';
    }

    const phoneDigits = values.phone.replace(/\D/g, '');
    if (!values.phone.trim()) {
      nextErrors.phone = 'Enter your phone number';
    } else if (phoneDigits.length < 7) {
      nextErrors.phone = 'Enter a valid phone number with country code';
    }

    if (!values.date) {
      nextErrors.date = 'Choose a date';
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) {
      nextErrors.date = 'Enter a valid date';
    } else if (values.date < todayIso) {
      nextErrors.date = 'Choose today or a future date';
    } else if (hoursConfigured) {
      const daySchedule = getScheduleForDate(cafe.hours, values.date);
      if (daySchedule && (daySchedule.closed || !daySchedule.open || !daySchedule.close)) {
        nextErrors.date = `Closed on ${daySchedule.day}. Choose another day`;
      }
    }

    if (!values.time) {
      nextErrors.time = 'Choose a time';
    } else {
      const chosenMins = parseTimeToMinutes(values.time);
      if (chosenMins === null) {
        nextErrors.time = 'Enter a valid time';
      } else if (hoursConfigured && values.date && !nextErrors.date) {
        const daySchedule = getScheduleForDate(cafe.hours, values.date);
        if (daySchedule && daySchedule.open && daySchedule.close) {
          const openMins = parseTimeToMinutes(daySchedule.open);
          const closeMins = parseTimeToMinutes(daySchedule.close);
          if (chosenMins < openMins || chosenMins > closeMins) {
            nextErrors.time = `Choose a time between ${formatTime12h(daySchedule.open)} and ${formatTime12h(daySchedule.close)}`;
          }
        }
      }
    }

    const guestCount = Number(values.guests);
    if (!values.guests.trim()) {
      nextErrors.guests = 'Enter number of guests';
    } else if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 20) {
      nextErrors.guests = 'Enter a whole number between 1 and 20';
    }

    return nextErrors;
  };

  const buildMessage = (data) =>
    [
      `Table booking request — ${cafe.name}`,
      `Name: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Date: ${data.date}`,
      `Time: ${formatTime12h(data.time)}`,
      `Guests: ${data.guests}`,
    ].join('\n');

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    const errorKeys = Object.keys(validationErrors);
    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      if (errorKeys.length > 1) {
        window.requestAnimationFrame(() => {
          errorSummaryRef.current?.focus();
          errorSummaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      } else {
        focusField(errorKeys[0]);
      }
      return;
    }

    const message = buildMessage(values);
    const whatsappDigits = cafe.whatsappNumber ? cafe.whatsappNumber.replace(/\D/g, '') : '';
    const whatsappUrl = whatsappDigits
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`
      : null;

    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }

    setSubmittedData({ message, whatsappUrl });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(submittedData.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="book"
      className={`surface-dark section motion-section${visible ? ' is-in' : ''}`}
      aria-labelledby="book-heading"
    >
      <div className="container booking-grid">
        <div className="booking-intro anim-rise">
          <h2 id="book-heading" className="display-section">
            Reserve a <em>table</em>
          </h2>

          <p className="booking-lead">
            Choose a date, time, and party size. We prepare a WhatsApp message with your booking details ready to send.
          </p>

          <ol className="booking-steps">
            <li className="booking-step-row anim-rise" style={{ '--stagger': '90ms' }}>
              <span className="booking-step-num tabular">1</span>
              <span>Pick a date and time within opening hours</span>
            </li>
            <li className="booking-step-row anim-rise" style={{ '--stagger': '145ms' }}>
              <span className="booking-step-num tabular">2</span>
              <span>Open WhatsApp with your details filled in</span>
            </li>
            <li className="booking-step-row anim-rise" style={{ '--stagger': '200ms' }}>
              <span className="booking-step-num tabular">3</span>
              <span>Send the message, confirmed when the cafe replies</span>
            </li>
          </ol>

          <p className="booking-note tabular anim-rise" style={{ '--stagger': '255ms' }}>
            <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>WhatsApp: {cafe.whatsappDisplay}</span>
          </p>
        </div>

        <div className="booking-panel surface-chalk anim-panel-rise" style={{ '--stagger': '100ms' }}>
          {submittedData ? (
            <div className="booking-confirm anim-confirm" role="status" aria-live="polite">
              <h3 className="booking-confirm-title">
                {submittedData.whatsappUrl ? 'Send your message in WhatsApp' : 'Booking message ready'}
              </h3>
              <p className="booking-confirm-text">
                {submittedData.whatsappUrl
                  ? 'WhatsApp opened in a new tab with your details filled in. Press send there. Your table is confirmed only when the cafe replies.'
                  : 'Sample mode: enter your real WhatsApp number in src/data/cafe.js to open WhatsApp directly. Your table is confirmed only when the cafe replies.'}
              </p>
              <div className="booking-summary tabular">{submittedData.message}</div>
              <div className="booking-confirm-actions">
                {submittedData.whatsappUrl && (
                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-brass"
                  >
                    <span>Open WhatsApp again</span>
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  className="btn btn-outline-light-panel"
                  onClick={handleCopy}
                >
                  {copied ? 'Message copied' : 'Copy message'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-light-panel"
                  onClick={() => setSubmittedData(null)}
                >
                  Edit details
                </button>
              </div>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              {presetNote && (
                <p className="preset-note" role="status" aria-live="polite">
                  {presetNote}
                </p>
              )}

              {errorEntries.length > 1 && (
                <div
                  ref={errorSummaryRef}
                  className="error-summary"
                  role="alert"
                  aria-labelledby="booking-error-summary-title"
                  tabIndex={-1}
                >
                  <p id="booking-error-summary-title" className="error-summary-title">
                    Please fix {errorEntries.length} fields before continuing
                  </p>
                  <ul className="error-summary-list">
                    {errorEntries.map(([fieldKey, message]) => (
                      <li key={fieldKey}>
                        <button
                          type="button"
                          className="error-summary-link"
                          onClick={() => focusField(fieldKey)}
                        >
                          <span>{FIELD_LABELS[fieldKey]}:</span> {message}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="form-row-two">
                <div className="field">
                  <label htmlFor="booking-name" className="field-label">
                    Name
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    className="field-input"
                    value={values.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'booking-name-error' : undefined}
                    required
                  />
                  {errors.name && (
                    <p id="booking-name-error" className="field-error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="booking-phone" className="field-label">
                    Phone number
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="With country code"
                    className="field-input tabular"
                    value={values.phone}
                    onChange={handleChange('phone')}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                    required
                  />
                  {errors.phone && (
                    <p id="booking-phone-error" className="field-error" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="form-row-two">
                <div className="field">
                  <label htmlFor="booking-date" className="field-label">
                    Date
                  </label>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    min={todayIso}
                    className="field-input tabular"
                    value={values.date}
                    onChange={handleChange('date')}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'booking-date-error' : undefined}
                    required
                  />
                  {errors.date && (
                    <p id="booking-date-error" className="field-error" role="alert">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="booking-time" className="field-label">
                    Time
                  </label>
                  <input
                    id="booking-time"
                    name="time"
                    type="time"
                    min={hoursConfigured && selectedSchedule?.open ? selectedSchedule.open : undefined}
                    max={hoursConfigured && selectedSchedule?.close ? selectedSchedule.close : undefined}
                    className="field-input tabular"
                    value={values.time}
                    onChange={handleChange('time')}
                    aria-invalid={Boolean(errors.time)}
                    aria-describedby={
                      errors.time ? 'booking-time-error' : 'booking-time-hint'
                    }
                    required
                  />
                  {errors.time ? (
                    <p id="booking-time-error" className="field-error" role="alert">
                      {errors.time}
                    </p>
                  ) : (
                    <p id="booking-time-hint" className="field-hint tabular">
                      {timeHint}
                    </p>
                  )}
                </div>
              </div>

              {availableTimeSlots.length > 0 && (
                <div className="field">
                  <span className="field-label">Quick time</span>
                  <div className="choice-pills" role="group" aria-label="Quick time selection">
                    {availableTimeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        className="choice-pill-btn tabular"
                        aria-pressed={values.time === slot}
                        onClick={() => selectQuickTime(slot)}
                      >
                        {formatTime12h(slot)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="field">
                <label htmlFor="booking-guests" className="field-label">
                  Number of guests
                </label>
                <div className="choice-pills" role="group" aria-label="Quick guest selection">
                  {QUICK_GUEST_OPTIONS.map((count) => (
                    <button
                      key={count}
                      type="button"
                      className="choice-pill-btn choice-pill-compact tabular"
                      aria-pressed={values.guests === count}
                      onClick={() => selectQuickGuests(count)}
                    >
                      {count}
                    </button>
                  ))}
                </div>
                <input
                  id="booking-guests"
                  name="guests"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={20}
                  step={1}
                  placeholder="Or enter 1 to 20"
                  className="field-input tabular"
                  value={values.guests}
                  onChange={handleChange('guests')}
                  aria-invalid={Boolean(errors.guests)}
                  aria-describedby={errors.guests ? 'booking-guests-error' : undefined}
                  required
                />
                {errors.guests && (
                  <p id="booking-guests-error" className="field-error" role="alert">
                    {errors.guests}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-terracotta btn-full">
                <span>Send booking on WhatsApp</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>

              <p className="form-helper-bottom">
                Send the WhatsApp message that opens next. Your table is confirmed only when the cafe replies.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
