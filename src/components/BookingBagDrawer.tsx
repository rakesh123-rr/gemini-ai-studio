import { ArrowRight, Trash2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BookingBagItem } from '../types';
import { TradeImage } from './TradeImage';

interface BookingBagDrawerProps {
  open: boolean;
  items: BookingBagItem[];
  promoCode: string | null;
  onApplyPromo: (code: string) => boolean;
  onClearPromo: () => void;
  onClose: () => void;
  onUpdateQty: (key: string, qty: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedToCheckout: () => void;
}

export function calculateBagTotals(items: BookingBagItem[], promoCode: string | null) {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const rawCallout = items.reduce((max, item) => Math.max(max, item.calloutFee), 0);
  const calloutFee = subtotal >= 500 || subtotal === 0 ? 0 : rawCallout;
  const discount = promoCode === 'GUILD10' ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount + calloutFee);
  return { subtotal, calloutFee, discount, total, waivedCallout: subtotal >= 500 && rawCallout > 0 };
}

export function BookingBagDrawer({
  open,
  items,
  promoCode,
  onApplyPromo,
  onClearPromo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}: BookingBagDrawerProps) {
  const [codeInput, setCodeInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!open) return null;

  const { subtotal, calloutFee, discount, total, waivedCallout } = calculateBagTotals(
    items,
    promoCode,
  );

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = onApplyPromo(codeInput.trim().toUpperCase());
    if (ok) {
      setPromoError('');
      setCodeInput('');
    } else {
      setPromoError('Try code GUILD10 for 10% off your booking.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Booking bag">
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close booking bag"
        className="fixed inset-0 bg-black/40 cursor-default"
      />

      {/* Drawer panel */}
      <div className="relative z-10 w-full max-w-md bg-tw-surface border-l border-tw-outline-variant h-full flex flex-col">
        <div className="px-6 py-4 border-b border-tw-outline-variant flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-tw-on-surface">
              Booking bag
            </h2>
            <p className="text-xs text-tw-on-surface-variant">
              Flat pricing locked before your pro arrives
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking bag"
            className="w-9 h-9 rounded-[6px] border border-tw-outline-variant flex items-center justify-center text-tw-on-surface hover:border-tw-outline cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Item list */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-display text-2xl font-semibold text-tw-on-surface">
                Your booking bag is empty
              </p>
              <p className="text-sm text-tw-on-surface-variant">
                Add a fixed-price trade service or architectural material kit to reserve a visit window.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-4 py-2 text-sm font-medium rounded-[6px] bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container cursor-pointer"
              >
                Browse services
              </button>
            </div>
          ) : (
            <>
              {subtotal < 500 && calloutFee > 0 && (
                <div className="p-3.5 rounded-[6px] bg-tw-surface-low border border-tw-outline-variant text-xs text-tw-on-surface-variant">
                  Add{' '}
                  <span className="tabular-mono font-medium text-tw-on-surface">
                    ${(500 - subtotal).toLocaleString()}
                  </span>{' '}
                  more to waive the <span className="tabular-mono">${calloutFee}</span> flat call-out fee.
                </div>
              )}

              {items.map((item) => (
                <div
                  key={item.key}
                  className="p-4 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant flex gap-3.5"
                >
                  <div className="w-18 h-18 rounded-[4px] overflow-hidden border border-tw-outline-variant bg-tw-surface-low shrink-0">
                    <TradeImage
                      src={item.image}
                      alt={item.title}
                      trade={item.trade}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-tw-on-surface leading-snug">
                        {item.title}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.title}`}
                        className="text-tw-outline hover:text-tw-error p-0.5 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-tw-on-surface-variant">{item.variantLabel}</p>
                    <p className="text-xs text-tw-on-surface-variant">
                      Pro: <span className="text-tw-on-surface">{item.proName}</span> ·{' '}
                      <span className="tabular-mono">{item.visitWindow}</span>
                    </p>

                    <div className="pt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-tw-outline-variant rounded-[4px]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-sm text-tw-on-surface hover:bg-tw-surface-container cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-7 text-center tabular-mono text-xs font-medium text-tw-on-surface">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-sm text-tw-on-surface hover:bg-tw-surface-container cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <span className="tabular-mono text-sm font-semibold text-tw-on-surface">
                        ${(item.unitPrice * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Summary footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-tw-outline-variant bg-tw-surface-low space-y-4">
            {/* Guild code form */}
            {promoCode ? (
              <div className="flex items-center justify-between text-xs px-3 py-2 rounded-[4px] bg-tw-surface-lowest border border-tw-outline-variant">
                <span className="text-tw-success font-medium">
                  Code <span className="tabular-mono">{promoCode}</span> applied (10% off)
                </span>
                <button
                  type="button"
                  onClick={onClearPromo}
                  className="text-tw-on-surface-variant hover:text-tw-on-surface underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handlePromoSubmit} className="space-y-1.5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Guild code (try GUILD10)"
                    aria-label="Guild promo code"
                    className="flex-1 h-9 px-3 text-xs rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface placeholder:text-tw-outline focus:border-tw-primary focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-9 px-3.5 text-xs font-medium rounded-[6px] border border-tw-outline-variant bg-tw-surface-lowest text-tw-on-surface hover:border-tw-outline cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-xs text-tw-error">{promoError}</p>}
              </form>
            )}

            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between text-tw-on-surface-variant">
                <dt>Subtotal</dt>
                <dd className="tabular-mono text-tw-on-surface">${subtotal.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between text-tw-on-surface-variant">
                <dt>Flat call-out fee</dt>
                <dd className="tabular-mono text-tw-on-surface">
                  {calloutFee === 0 ? (waivedCallout ? '$0 (waived)' : '$0') : `$${calloutFee}`}
                </dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-tw-success">
                  <dt>Guild discount (10%)</dt>
                  <dd className="tabular-mono">−${discount.toLocaleString()}</dd>
                </div>
              )}
              <div className="pt-2.5 border-t border-tw-outline-variant flex justify-between font-semibold text-base text-tw-on-surface">
                <dt>Estimated total</dt>
                <dd className="tabular-mono">${total.toLocaleString()}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full h-11 px-5 rounded-[6px] bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Confirm booking details</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
