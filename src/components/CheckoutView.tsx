import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BookingBagItem, BookingCustomerDetails } from '../types';
import { calculateBagTotals } from './BookingBagDrawer';

interface CheckoutViewProps {
  items: BookingBagItem[];
  promoCode: string | null;
  onBack: () => void;
  onConfirmBooking: (customer: BookingCustomerDetails) => void;
}

export function CheckoutView({
  items,
  promoCode,
  onBack,
  onConfirmBooking,
}: CheckoutViewProps) {
  const [form, setForm] = useState<BookingCustomerDetails>({
    fullName: '',
    phone: '',
    email: '',
    streetAddress: '',
    unit: '',
    postalCode: '',
    accessNotes: '',
    paymentMethod: 'completion',
  });
  const [errorMsg, setErrorMsg] = useState('');

  const { subtotal, calloutFee, discount, total } = calculateBagTotals(items, promoCode);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.streetAddress.trim() || !form.postalCode.trim()) {
      setErrorMsg('Please complete your name, phone number, street address, and postal code.');
      return;
    }
    setErrorMsg('');
    onConfirmBooking(form);
  };

  if (items.length === 0) {
    return (
      <section className="py-16 bg-tw-surface">
        <div className="max-w-xl mx-auto px-4 text-center space-y-4">
          <h1 className="font-display text-3xl font-semibold text-tw-on-surface">
            No items selected for booking
          </h1>
          <p className="text-sm text-tw-on-surface-variant">
            Select a fixed-price trade service or architectural material kit first.
          </p>
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 rounded-[6px] bg-tw-primary text-tw-on-primary text-sm font-medium cursor-pointer"
          >
            Return to catalog
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 bg-tw-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-tw-on-surface-variant hover:text-tw-primary cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to catalog</span>
        </button>

        <div className="mt-5 pb-6 border-b border-tw-outline-variant">
          <h1 className="font-display text-[32px] leading-[36px] sm:text-[36px] sm:leading-[42px] font-semibold text-tw-on-surface">
            Confirm booking &amp; visit address
          </h1>
          <p className="mt-1 text-sm text-tw-on-surface-variant">
            Your pro receives these details immediately and sends live arrival updates for your visit window.
          </p>
        </div>

        {/* Balanced 2-column split per Tradewell layout spec */}
        <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Homeowner & service address form */}
          <div className="lg:col-span-7 space-y-6">
            {errorMsg && (
              <div
                role="alert"
                className="p-4 rounded-[6px] bg-tw-error-container text-tw-on-error-container text-sm border border-tw-error"
              >
                {errorMsg}
              </div>
            )}

            <div className="p-6 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-5">
              <h2 className="text-lg font-semibold text-tw-on-surface">1. Homeowner contact</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="chk-name" className="block text-xs font-medium text-tw-on-surface-variant">
                    Full name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Clara Jensen"
                    className="w-full h-11 px-3.5 text-sm rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface focus:border-tw-primary focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="chk-phone" className="block text-xs font-medium text-tw-on-surface-variant">
                    Mobile phone (for arrival texts)
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="(503) 555-0148"
                    className="w-full h-11 px-3.5 text-sm rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface focus:border-tw-primary focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1.5">
                  <label htmlFor="chk-email" className="block text-xs font-medium text-tw-on-surface-variant">
                    Email address (receipt &amp; warranty)
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="clara@example.com"
                    className="w-full h-11 px-3.5 text-sm rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface focus:border-tw-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-5">
              <h2 className="text-lg font-semibold text-tw-on-surface">2. Property address &amp; access</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label htmlFor="chk-street" className="block text-xs font-medium text-tw-on-surface-variant">
                    Street address
                  </label>
                  <input
                    id="chk-street"
                    type="text"
                    required
                    value={form.streetAddress}
                    onChange={(e) => setForm({ ...form, streetAddress: e.target.value })}
                    placeholder="2842 NE 31st Ave"
                    className="w-full h-11 px-3.5 text-sm rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface focus:border-tw-primary focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="chk-postal" className="block text-xs font-medium text-tw-on-surface-variant">
                    Postal code
                  </label>
                  <input
                    id="chk-postal"
                    type="text"
                    required
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    placeholder="97212"
                    className="w-full h-11 px-3.5 text-sm tabular-mono rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface focus:border-tw-primary focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-3 space-y-1.5">
                  <label htmlFor="chk-notes" className="block text-xs font-medium text-tw-on-surface-variant">
                    Property access, shutoff location, or parking notes (optional)
                  </label>
                  <textarea
                    id="chk-notes"
                    rows={3}
                    value={form.accessNotes}
                    onChange={(e) => setForm({ ...form, accessNotes: e.target.value })}
                    placeholder="Gate latch code, panel closet location, or driveway parking instructions..."
                    className="w-full p-3.5 text-sm rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface focus:border-tw-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-4">
              <h2 className="text-lg font-semibold text-tw-on-surface">3. Payment method</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, paymentMethod: 'completion' })}
                  className={`p-4 rounded-[6px] border text-left cursor-pointer ${
                    form.paymentMethod === 'completion'
                      ? 'border-tw-primary bg-tw-surface-low'
                      : 'border-tw-outline-variant hover:border-tw-outline'
                  }`}
                >
                  <p className="text-sm font-semibold text-tw-on-surface">Pay on completion</p>
                  <p className="mt-1 text-xs text-tw-on-surface-variant">
                    Zero charge today. Settle by card or check once your pro completes sign-off.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, paymentMethod: 'card' })}
                  className={`p-4 rounded-[6px] border text-left cursor-pointer ${
                    form.paymentMethod === 'card'
                      ? 'border-tw-primary bg-tw-surface-low'
                      : 'border-tw-outline-variant hover:border-tw-outline'
                  }`}
                >
                  <p className="text-sm font-semibold text-tw-on-surface">Authorize card now</p>
                  <p className="mt-1 text-xs text-tw-on-surface-variant">
                    Held in guild escrow and released automatically after inspection sign-off.
                  </p>
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Sticky booking receipt */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 p-6 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-5">
            <h2 className="font-display text-2xl font-semibold text-tw-on-surface">
              Booking summary
            </h2>

            <div className="divide-y divide-tw-outline-variant border-y border-tw-outline-variant">
              {items.map((item) => (
                <div key={item.key} className="py-3.5 flex items-start justify-between gap-3">
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-sm font-semibold text-tw-on-surface">
                      {item.title} {item.quantity > 1 ? `× ${item.quantity}` : ''}
                    </p>
                    <p className="text-xs text-tw-on-surface-variant">{item.variantLabel}</p>
                    <p className="text-xs text-tw-on-surface-variant">
                      {item.proName} · <span className="tabular-mono">{item.visitWindow}</span>
                    </p>
                  </div>
                  <span className="tabular-mono text-sm font-medium text-tw-on-surface shrink-0">
                    ${(item.unitPrice * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-tw-on-surface-variant">
                <dt>Subtotal</dt>
                <dd className="tabular-mono text-tw-on-surface">${subtotal.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between text-tw-on-surface-variant">
                <dt>Flat call-out fee</dt>
                <dd className="tabular-mono text-tw-on-surface">
                  {calloutFee === 0 ? '$0' : `$${calloutFee}`}
                </dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-tw-success">
                  <dt>Guild discount (GUILD10)</dt>
                  <dd className="tabular-mono">−${discount.toLocaleString()}</dd>
                </div>
              )}
              <div className="pt-3 border-t border-tw-outline-variant flex justify-between text-base font-semibold text-tw-on-surface">
                <dt>Total due ({form.paymentMethod === 'completion' ? 'on completion' : 'escrow'})</dt>
                <dd className="tabular-mono">${total.toLocaleString()}</dd>
              </div>
            </dl>

            <button
              type="submit"
              className="w-full h-11 px-5 rounded-[6px] bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Confirm booking</span>
            </button>

            <div className="flex items-start gap-2 text-xs text-tw-on-surface-variant">
              <ShieldCheck className="w-4 h-4 text-tw-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Free rescheduling up to 4 hours before your visit window. Written 2-year Tradewell warranty attached to your receipt.
              </span>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
