import { Check, MessageSquare, RefreshCw, ShieldCheck } from 'lucide-react';
import { BookingRecord, BookingStepStatus, Pro } from '../types';

interface BookingTrackerViewProps {
  bookings: BookingRecord[];
  activeBookingId: string;
  pros: Pro[];
  onSelectBooking: (id: string) => void;
  onAdvanceStatus: (bookingId: string) => void;
  onMessagePro: (pro: Pro) => void;
  onBrowseCatalog: () => void;
}

const TIMELINE_STEPS: Array<{ status: BookingStepStatus; label: string }> = [
  { status: 'confirmed', label: 'Booking confirmed' },
  { status: 'assigned', label: 'Pro assigned & stocked' },
  { status: 'en_route', label: 'En route to property' },
  { status: 'in_progress', label: 'Work in progress' },
  { status: 'completed', label: 'Completed & signed off' },
];

export function BookingTrackerView({
  bookings,
  activeBookingId,
  pros,
  onSelectBooking,
  onAdvanceStatus,
  onMessagePro,
  onBrowseCatalog,
}: BookingTrackerViewProps) {
  const activeBooking =
    bookings.find((b) => b.id === activeBookingId) ?? bookings[0];

  if (!activeBooking) {
    return (
      <section className="py-16 bg-tw-surface">
        <div className="max-w-xl mx-auto px-4 text-center space-y-4">
          <h1 className="font-display text-3xl font-semibold text-tw-on-surface">
            No active bookings yet
          </h1>
          <p className="text-sm text-tw-on-surface-variant">
            Once you confirm a service or fixture booking, live arrival tracking and your itemized receipt appear here.
          </p>
          <button
            type="button"
            onClick={onBrowseCatalog}
            className="px-5 py-2.5 rounded-[6px] bg-tw-primary text-tw-on-primary text-sm font-medium cursor-pointer"
          >
            Browse services
          </button>
        </div>
      </section>
    );
  }

  const currentIdx = TIMELINE_STEPS.findIndex((s) => s.status === activeBooking.status);
  const assignedPro = pros.find((p) => p.id === activeBooking.proId) ?? pros[0];
  const isCompleted = activeBooking.status === 'completed';

  return (
    <section className="py-10 bg-tw-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-tw-outline-variant">
          <div className="space-y-1.5">
            <p className="tabular-mono text-xs text-tw-on-surface-variant">
              Booking reference · {activeBooking.id} · Placed {activeBooking.createdAt}
            </p>
            <h1 className="font-display text-[32px] leading-[36px] sm:text-[36px] sm:leading-[42px] font-semibold text-tw-on-surface">
              Live visit tracking
            </h1>
          </div>

          {bookings.length > 1 && (
            <div className="flex items-center gap-2">
              <label htmlFor="booking-select" className="text-xs text-tw-on-surface-variant">
                Select booking
              </label>
              <select
                id="booking-select"
                value={activeBooking.id}
                onChange={(e) => onSelectBooking(e.target.value)}
                className="h-10 px-3 text-xs tabular-mono rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface focus:border-tw-primary focus:outline-none cursor-pointer"
              >
                {bookings.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.id} — {b.proName}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Balanced 2-column split: live timeline on left, sticky receipt on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: live arrival banner + timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      isCompleted ? 'bg-tw-success' : 'bg-tw-secondary'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-tw-on-surface">
                    {TIMELINE_STEPS[currentIdx]?.label}
                  </span>
                </div>
                <span className="tabular-mono text-xs font-medium text-tw-secondary">
                  {activeBooking.etaText}
                </span>
              </div>

              <p className="text-sm leading-6 text-tw-on-surface-variant">
                {activeBooking.timelineNotes[activeBooking.status]}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onAdvanceStatus(activeBooking.id)}
                  className="h-10 px-4 rounded-[6px] bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>{isCompleted ? 'Reset live preview' : 'Update arrival'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onMessagePro(assignedPro)}
                  className="h-10 px-4 rounded-[6px] border border-tw-outline-variant text-tw-on-surface hover:border-tw-outline text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Message pro</span>
                </button>
              </div>
            </div>

            {/* Step-by-step progress timeline */}
            <div className="p-6 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-tw-on-surface">Job milestones</h2>
                <span className="tabular-mono text-xs text-tw-on-surface-variant">
                  Visit window: {activeBooking.visitWindow}
                </span>
              </div>

              <ol className="space-y-5">
                {TIMELINE_STEPS.map((step, idx) => {
                  const done = idx < currentIdx || (isCompleted && idx === currentIdx);
                  const active = idx === currentIdx && !isCompleted;

                  return (
                    <li
                      key={step.status}
                      className="flex items-start gap-4 transition-opacity duration-200"
                    >
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                          done
                            ? 'bg-tw-primary border-tw-primary text-tw-on-primary'
                            : active
                              ? 'bg-tw-secondary border-tw-secondary text-tw-on-secondary'
                              : 'bg-tw-surface-low border-tw-outline-variant text-tw-outline'
                        }`}
                      >
                        {done ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <span className="tabular-mono text-[11px] font-medium">{idx + 1}</span>
                        )}
                      </div>

                      <div className="space-y-1 flex-1 pb-4 border-b border-tw-outline-variant last:border-b-0 last:pb-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <p
                            className={`text-sm font-semibold ${
                              done || active ? 'text-tw-on-surface' : 'text-tw-outline'
                            }`}
                          >
                            {step.label}
                          </p>
                          <span className="text-xs text-tw-on-surface-variant">
                            {done ? 'Done' : active ? 'Active' : 'Pending'}
                          </span>
                        </div>
                        <p className="text-xs leading-5 text-tw-on-surface-variant">
                          {activeBooking.timelineNotes[step.status]}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Right 5 cols: Sticky receipt & assigned Pro */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="p-6 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-tw-on-surface">
                  Booking receipt
                </h2>
                <span className="tabular-mono text-xs font-medium text-tw-primary">
                  {activeBooking.id}
                </span>
              </div>

              {/* Assigned Pro */}
              <div className="p-3.5 rounded-[6px] bg-tw-surface-low border border-tw-outline-variant flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-tw-primary text-tw-on-primary font-display font-semibold flex items-center justify-center shrink-0">
                    {assignedPro.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-tw-on-surface truncate">
                      {activeBooking.proName}
                    </p>
                    <p className="text-xs text-tw-on-surface-variant truncate">
                      {activeBooking.proRole} · <span className="tabular-mono">{activeBooking.proLicense}</span>
                    </p>
                  </div>
                </div>
                <span className="tabular-mono text-xs font-medium text-tw-on-surface shrink-0">
                  {assignedPro.rating.toFixed(2)}
                </span>
              </div>

              {/* Itemized lines */}
              <div className="divide-y divide-tw-outline-variant border-y border-tw-outline-variant">
                {activeBooking.items.map((item) => (
                  <div key={item.key} className="py-3 flex justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium text-tw-on-surface">
                        {item.title} {item.quantity > 1 ? `× ${item.quantity}` : ''}
                      </p>
                      <p className="text-xs text-tw-on-surface-variant">{item.variantLabel}</p>
                    </div>
                    <span className="tabular-mono text-tw-on-surface shrink-0">
                      ${(item.unitPrice * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between text-tw-on-surface-variant">
                  <dt>Flat call-out fee</dt>
                  <dd className="tabular-mono text-tw-on-surface">${activeBooking.calloutFee}</dd>
                </div>
                {activeBooking.discount > 0 && (
                  <div className="flex justify-between text-tw-success">
                    <dt>Guild discount</dt>
                    <dd className="tabular-mono">−${activeBooking.discount.toLocaleString()}</dd>
                  </div>
                )}
                <div className="pt-2.5 border-t border-tw-outline-variant flex justify-between text-base font-semibold text-tw-on-surface">
                  <dt>
                    Total ({activeBooking.customer.paymentMethod === 'completion' ? 'pay on completion' : 'authorized'})
                  </dt>
                  <dd className="tabular-mono">${activeBooking.total.toLocaleString()}</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-tw-outline-variant space-y-1 text-xs text-tw-on-surface-variant">
                <p className="font-medium text-tw-on-surface">Service address</p>
                <p>
                  {activeBooking.customer.fullName} · {activeBooking.customer.streetAddress},{' '}
                  <span className="tabular-mono">{activeBooking.customer.postalCode}</span>
                </p>
                {activeBooking.customer.accessNotes && (
                  <p className="pt-1">Notes: {activeBooking.customer.accessNotes}</p>
                )}
              </div>

              <div className="flex items-start gap-2 text-xs text-tw-on-surface-variant">
                <ShieldCheck className="w-4 h-4 text-tw-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>Covered by the Tradewell 2-year written guild craft warranty.</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
