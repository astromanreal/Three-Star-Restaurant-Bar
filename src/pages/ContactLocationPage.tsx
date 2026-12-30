import {FormEvent, useState} from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurantData';

interface ReservationRecord {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
}

const STORAGE_KEY = 'three-star-reservations';

function loadLastReservation(): ReservationRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const list = JSON.parse(raw) as ReservationRecord[];
    return list[0] ?? null;
  } catch {
    return null;
  }
}

export function ContactLocationPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState('4');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<ReservationRecord | null>(() => loadLastReservation());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!date) {
      setError('Please choose a preferred reservation date.');
      return;
    }

    const record: ReservationRecord = {
      id: `TS-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      notes: notes.trim(),
    };

    try {
      const prevRaw = localStorage.getItem(STORAGE_KEY);
      const prev = prevRaw ? (JSON.parse(prevRaw) as ReservationRecord[]) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...prev].slice(0, 10)));
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(record);
    setName('');
    setPhone('');
    setDate('');
    setNotes('');
  };

  const buildWhatsAppBookingUrl = (rec: ReservationRecord) => {
    const message = `Hello Three Star Restaurant and Bar, I would like to confirm a table request (${rec.id}): Name: ${rec.name}, Guests: ${rec.guests}, Date: ${rec.date}, Time: ${rec.time}, Phone: ${rec.phone}${rec.notes ? `, Notes: ${rec.notes}` : ''}.`;
    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 lg:pt-16">
        <p className="text-xs font-semibold tracking-wider text-[#1f5c45] uppercase dark:text-[#63b595]">
          Visit or Reserve
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-[#1b1714] sm:text-5xl dark:text-[#f4efe6]">
          Contact &amp; Location
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#524940] sm:text-base dark:text-[#b8afa2]">
          Reach us directly for table bookings, group platters, or directions to Verna Pirni, Nagve,
          Goa 403722.
        </p>
      </div>

      {/* Full-Width Extra Zoomed-In Satellite Map */}
      <section aria-label="Full-width satellite map" className="w-full border-y border-[#ddd4c5] bg-[#dfd7c9] dark:border-[#2c2620] dark:bg-[#12100e]">
        <iframe
          title="Full-width satellite view map of Three Star Restaurant and Bar at 15.3571415, 73.927286"
          src={RESTAURANT_INFO.mapEmbedUrl}
          className="h-[380px] w-full border-0 sm:h-[460px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>

      {/* Contact Details + Reservation Form */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left: Details */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h2 className="text-2xl font-semibold text-[#1b1714] dark:text-[#f4efe6]">
                Address &amp; Hours
              </h2>

              <dl className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9e5d0c] dark:text-[#d99026]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#1b1714] dark:text-[#f4efe6]">Address</dt>
                    <dd className="mt-0.5 text-[#524940] dark:text-[#b8afa2]">
                      {RESTAURANT_INFO.name}
                      <br />
                      {RESTAURANT_INFO.addressLine1}
                      <br />
                      {RESTAURANT_INFO.addressLine2}
                    </dd>
                    <dd className="tabular-nums mt-1 text-xs text-[#665c52] dark:text-[#9c9286]">
                      Coordinates: {RESTAURANT_INFO.coordinatesDisplay}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9e5d0c] dark:text-[#d99026]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#1b1714] dark:text-[#f4efe6]">
                      Opening Hours
                    </dt>
                    <dd className="tabular-nums mt-0.5 text-[#524940] dark:text-[#b8afa2]">
                      {RESTAURANT_INFO.hours}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9e5d0c] dark:text-[#d99026]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#1b1714] dark:text-[#f4efe6]">Phone</dt>
                    <dd className="mt-0.5">
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="tabular-nums font-medium text-[#9e5d0c] hover:underline dark:text-[#d99026]"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#9e5d0c] px-5 py-2.5 text-sm font-semibold text-[#fffdf9] transition-colors hover:bg-[#854e0a] dark:bg-[#d99026] dark:text-[#12100e] dark:hover:bg-[#e5a33e]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>

              <a
                href={RESTAURANT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#1f5c45] px-5 py-2.5 text-sm font-semibold text-[#1f5c45] transition-colors hover:bg-[#1f5c45] hover:text-[#fffdf9] dark:border-[#63b595] dark:text-[#63b595] dark:hover:bg-[#63b595] dark:hover:text-[#12100e]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Reservation & Inquiry Form */}
          <div className="theme-surface rounded-2xl border border-[#ddd4c5] bg-[#fffdf9] p-6 sm:p-8 lg:col-span-7 dark:border-[#2c2620] dark:bg-[#1a1714]">
            <h2 className="text-2xl font-semibold text-[#1b1714] dark:text-[#f4efe6]">
              Table Reservation &amp; Inquiry
            </h2>
            <p className="mt-1.5 text-sm text-[#524940] dark:text-[#b8afa2]">
              Submit your preferred date and party size below. For immediate same-day seating, call
              us or send your request directly on WhatsApp.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-[#1f5c45]/40 bg-[#1f5c45]/10 p-4 dark:border-[#63b595]/40 dark:bg-[#1f5c45]/20"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1f5c45] dark:text-[#63b595]"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-[#1b1714] dark:text-[#f4efe6]">
                      Request saved ({submitted.id}) for {submitted.name}
                    </p>
                    <p className="tabular-nums mt-0.5 text-[#524940] dark:text-[#d4ccc0]">
                      {submitted.guests} guests · {submitted.date} at {submitted.time} ·{' '}
                      {submitted.phone}
                    </p>
                    <a
                      href={buildWhatsAppBookingUrl(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[#1f5c45] underline-offset-4 hover:underline dark:text-[#63b595]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send this booking via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-[#524940] dark:text-[#b8afa2]">
                  Full Name *
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-[#cfc4b2] bg-[#f7f3ec] px-3.5 py-2.5 text-sm text-[#1b1714] placeholder:text-[#8c8276] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6] dark:placeholder:text-[#6e655b] dark:focus:border-[#d99026]"
                  />
                </label>

                <label className="block text-xs font-medium text-[#524940] dark:text-[#b8afa2]">
                  Phone Number *
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98220 00000"
                    className="tabular-nums mt-1.5 w-full rounded-lg border border-[#cfc4b2] bg-[#f7f3ec] px-3.5 py-2.5 text-sm text-[#1b1714] placeholder:text-[#8c8276] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6] dark:placeholder:text-[#6e655b] dark:focus:border-[#d99026]"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block text-xs font-medium text-[#524940] dark:text-[#b8afa2]">
                  Date *
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="tabular-nums mt-1.5 w-full rounded-lg border border-[#cfc4b2] bg-[#f7f3ec] px-3 py-2.5 text-sm text-[#1b1714] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6] dark:focus:border-[#d99026]"
                  />
                </label>

                <label className="block text-xs font-medium text-[#524940] dark:text-[#b8afa2]">
                  Preferred Time
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="tabular-nums mt-1.5 w-full rounded-lg border border-[#cfc4b2] bg-[#f7f3ec] px-3 py-2.5 text-sm text-[#1b1714] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6] dark:focus:border-[#d99026]"
                  >
                    {[
                      '11:30',
                      '12:30',
                      '13:30',
                      '14:30',
                      '18:30',
                      '19:30',
                      '20:30',
                      '21:30',
                      '22:00',
                    ].map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs font-medium text-[#524940] dark:text-[#b8afa2]">
                  Party Size
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="tabular-nums mt-1.5 w-full rounded-lg border border-[#cfc4b2] bg-[#f7f3ec] px-3 py-2.5 text-sm text-[#1b1714] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6] dark:focus:border-[#d99026]"
                  >
                    {['1', '2', '3', '4', '5', '6', '8', '10+'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block text-xs font-medium text-[#524940] dark:text-[#b8afa2]">
                Occasion or Inquiry Notes
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Dietary preferences, birthday table, outdoor seating, or catering inquiry..."
                  className="mt-1.5 w-full rounded-lg border border-[#cfc4b2] bg-[#f7f3ec] p-3 text-sm text-[#1b1714] placeholder:text-[#8c8276] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6] dark:placeholder:text-[#6e655b] dark:focus:border-[#d99026]"
                />
              </label>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#b42318] dark:text-[#f97066]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#1b1714] px-6 py-3 text-sm font-semibold text-[#f7f3ec] transition-colors hover:bg-[#332c26] sm:w-auto dark:bg-[#d99026] dark:text-[#12100e] dark:hover:bg-[#e5a33e]"
              >
                Submit Reservation Request
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
