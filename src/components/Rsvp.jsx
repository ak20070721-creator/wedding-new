import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Heart, Loader2, Send } from 'lucide-react';
import { submitRsvp } from '../lib/supabase';
import { LotusDivider } from './illustrations/GaneshaMotif';

const INITIAL_FORM = {
  guestName: '',
  guestsCount: '2',
  attending: 'yes',
  attendingDay: 'both',
  message: '',
  website: '', // Honeypot anti-spam field
};

export function Rsvp() {
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedGuest, setSubmittedGuest] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.guestName.trim() || form.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter your full name so we can welcome you.';
    }
    const count = Number(form.guestsCount);
    if (!Number.isInteger(count) || count < 1 || count > 10) {
      nextErrors.guestsCount = 'Please select between 1 and 10 guests.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check: silently pretend success if filled by a bot
    if (form.website.trim() !== '') {
      setSubmittedGuest({
        name: form.guestName.trim() || 'Guest',
        attending: form.attending,
      });
      return;
    }

    if (!validate()) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      await submitRsvp(form);
      setSubmittedGuest({
        name: form.guestName.trim(),
        attending: form.attending,
        guestsCount: form.guestsCount,
        attendingDay: form.attendingDay,
      });
    } catch (err) {
      setSubmitError(
        err?.message || 'Unable to submit right now. Please try again in a moment.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitError('');
    setSubmittedGuest(null);
  };

  return (
    <section
      id="rsvp"
      aria-label="RSVP Form"
      className="relative py-12 sm:py-16"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="royal-border-frame rounded-3xl bg-parchment-50/95 px-5 py-8 sm:px-10 sm:py-12">
          <div className="text-center">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
              Kindly Respond
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-burgundy sm:text-5xl">
              RSVP
            </h2>
            <p className="mt-2 font-body text-sm text-ink-muted sm:text-base">
              Please let us know if you will be joining our royal celebrations in Karjat.
            </p>
            <LotusDivider className="mx-auto my-4 h-6 w-48" />
          </div>

          <AnimatePresence mode="wait">
            {submittedGuest ? (
              <motion.div
                key="rsvp-success"
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-2xl border border-gold/60 bg-ivory px-6 py-8 text-center shadow-card"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-royal/10 text-emerald-royal">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-3xl font-bold text-burgundy">
                  Thank you, {submittedGuest.name}!
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink-muted sm:text-base">
                  {submittedGuest.attending === 'no'
                    ? 'We will miss you dearly, and thank you for sending your warm wishes and blessings to Anjali & Hitesh.'
                    : submittedGuest.attending === 'maybe'
                      ? 'Your response is noted! We hope everything aligns so you can celebrate with us at Mist Paradise Resort, Karjat.'
                      : `We are thrilled to welcome you (${submittedGuest.guestsCount} ${
                          Number(submittedGuest.guestsCount) === 1 ? 'guest' : 'guests'
                        }) to Mist Paradise Resort, Karjat!`}
                </p>

                <div className="mt-6 flex items-center justify-center gap-1.5 font-serif text-sm italic text-burgundy">
                  <Heart className="h-4 w-4 fill-burgundy text-burgundy" aria-hidden="true" />
                  <span>The Sinha Family</span>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center justify-center rounded-full border border-gold bg-parchment-50 px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-burgundy transition hover:bg-gold-pale/50 focus-royal"
                >
                  Submit another response
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="rsvp-form"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="mt-4 space-y-5"
              >
                {/* Hidden honeypot field */}
                <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor="rsvp-website">Website</label>
                  <input
                    id="rsvp-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange('website')}
                  />
                </div>

                {/* Guest Name */}
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-burgundy"
                  >
                    Guest Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="rsvp-name"
                    name="guestName"
                    type="text"
                    required
                    value={form.guestName}
                    onChange={handleChange('guestName')}
                    placeholder="e.g., Aarav & Priya Sharma"
                    aria-invalid={Boolean(errors.guestName)}
                    aria-describedby={errors.guestName ? 'rsvp-name-error' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-gold/55 bg-ivory px-4 py-3 font-body text-sm text-ink placeholder:text-ink-soft/60 focus-royal"
                  />
                  {errors.guestName && (
                    <p
                      id="rsvp-name-error"
                      role="alert"
                      className="mt-1.5 font-sans text-xs font-medium text-floral-crimson"
                    >
                      {errors.guestName}
                    </p>
                  )}
                </div>

                {/* Number of Guests & Attendance */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-burgundy"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="rsvp-guests"
                      name="guestsCount"
                      value={form.guestsCount}
                      onChange={handleChange('guestsCount')}
                      className="mt-1.5 w-full rounded-xl border border-gold/55 bg-ivory px-4 py-3 font-body text-sm text-ink focus-royal"
                    >
                      {Array.from({ length: 10 }, (_, idx) => idx + 1).map((num) => (
                        <option key={num} value={String(num)}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-burgundy">
                      Will you attend?
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Will you attend?"
                      className="mt-1.5 grid grid-cols-3 gap-2"
                    >
                      {[
                        { value: 'yes', label: 'Yes' },
                        { value: 'maybe', label: 'Maybe' },
                        { value: 'no', label: 'No' },
                      ].map((opt) => {
                        const checked = form.attending === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 font-sans text-sm font-medium transition focus-within:ring-2 focus-within:ring-gold ${
                              checked
                                ? 'border-burgundy bg-burgundy text-parchment-50 shadow-sm'
                                : 'border-gold/55 bg-ivory text-ink hover:bg-parchment-100'
                            }`}
                          >
                            <input
                              type="radio"
                              name="attending"
                              value={opt.value}
                              checked={checked}
                              onChange={handleChange('attending')}
                              className="sr-only"
                            />
                            <span>{opt.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Conditional Which Day selector (hidden when "No") */}
                {form.attending !== 'no' && (
                  <div>
                    <span className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-burgundy">
                      Which day will you join us?
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Which day will you join us?"
                      className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-3"
                    >
                      {[
                        { value: '17-jan', label: '17 January' },
                        { value: '18-jan', label: '18 January' },
                        { value: 'both', label: 'Both Days' },
                      ].map((opt) => {
                        const checked = form.attendingDay === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 font-sans text-sm font-medium transition focus-within:ring-2 focus-within:ring-gold ${
                              checked
                                ? 'border-emerald-royal bg-emerald-royal text-gold-pale shadow-sm'
                                : 'border-gold/55 bg-ivory text-ink hover:bg-parchment-100'
                            }`}
                          >
                            <input
                              type="radio"
                              name="attendingDay"
                              value={opt.value}
                              checked={checked}
                              onChange={handleChange('attendingDay')}
                              className="sr-only"
                            />
                            <span>{opt.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Optional Message */}
                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-burgundy"
                  >
                    Blessings or Notes (Optional)
                  </label>
                  <textarea
                    id="rsvp-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Share a blessing for the couple, arrival time, or dietary notes..."
                    className="mt-1.5 w-full rounded-xl border border-gold/55 bg-ivory px-4 py-3 font-body text-sm text-ink placeholder:text-ink-soft/60 focus-royal"
                  />
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-floral-crimson/35 bg-floral-rose/10 px-4 py-2.5 font-sans text-xs font-medium text-floral-crimson"
                  >
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-7 py-3.5 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-parchment-50 shadow-royal transition hover:bg-burgundy-dark focus-royal disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Response...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-gold-light" aria-hidden="true" />
                      <span>Confirm RSVP</span>
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
