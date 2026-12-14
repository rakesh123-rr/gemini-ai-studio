import { ArrowLeft, Calendar, Check, MessageSquare, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { VISIT_WINDOWS } from '../data/catalog';
import { CatalogItem, Pro } from '../types';
import { TradeImage } from './TradeImage';

interface ItemDetailViewProps {
  item: CatalogItem;
  pros: Pro[];
  onBack: () => void;
  onAddToBag: (payload: {
    item: CatalogItem;
    variantId: string;
    proId: string;
    visitWindow: string;
    quantity: number;
    openCheckout?: boolean;
  }) => void;
  onViewPro: (proId: string) => void;
  onMessagePro: (pro: Pro) => void;
}

export function ItemDetailView({
  item,
  pros,
  onBack,
  onAddToBag,
  onViewPro,
  onMessagePro,
}: ItemDetailViewProps) {
  const tradePros = pros.filter(
    (p) => item.recommendedProIds.includes(p.id) || p.trade === item.trade,
  );
  const [selectedImage, setSelectedImage] = useState(item.image);
  const [selectedVariantId, setSelectedVariantId] = useState(item.variants[0].id);
  const [selectedProId, setSelectedProId] = useState(tradePros[0]?.id ?? pros[0].id);
  const [visitWindow, setVisitWindow] = useState(item.nextWindow || VISIT_WINDOWS[0]);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant =
    item.variants.find((v) => v.id === selectedVariantId) ?? item.variants[0];
  const selectedPro = pros.find((p) => p.id === selectedProId) ?? pros[0];
  const lineSubtotal = selectedVariant.price * quantity;
  const effectiveCallout = lineSubtotal >= 500 || !selectedVariant.includesInstall ? 0 : item.calloutFee;

  const handleAdd = (openCheckout = false) => {
    onAddToBag({
      item,
      variantId: selectedVariant.id,
      proId: selectedPro.id,
      visitWindow,
      quantity,
      openCheckout,
    });
    if (!openCheckout) {
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1800);
    }
  };

  return (
    <div className="bg-tw-surface pb-24 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-tw-on-surface-variant hover:text-tw-primary cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to catalog</span>
        </button>

        {/* Contiguous 12-column PDP split */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 columns: imagery, scope, specs, reviews */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <div className="aspect-[4/3] w-full rounded-[6px] overflow-hidden border border-tw-outline-variant bg-tw-surface-low">
                <TradeImage
                  src={selectedImage}
                  alt={item.title}
                  trade={item.trade}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 max-w-xs">
                {[item.image, item.secondaryImage].map((imgSrc, idx) => (
                  <button
                    key={`${imgSrc}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(imgSrc)}
                    className={`aspect-[4/3] rounded-[4px] overflow-hidden border cursor-pointer ${
                      selectedImage === imgSrc
                        ? 'border-tw-primary'
                        : 'border-tw-outline-variant hover:border-tw-outline opacity-80'
                    }`}
                  >
                    <TradeImage
                      src={imgSrc}
                      alt={`${item.title} studio angle ${idx + 1}`}
                      trade={item.trade}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Description & Included scope */}
            <div className="pt-6 border-t border-tw-outline-variant space-y-4">
              <h2 className="font-display text-[28px] leading-[34px] font-semibold text-tw-on-surface">
                Scope of work &amp; craft details
              </h2>
              <p className="text-base leading-6 text-tw-on-surface-variant">
                {item.description}
              </p>

              <ul className="space-y-2.5 pt-2">
                {item.includedScope.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-tw-on-surface">
                    <Check className="w-4 h-4 text-tw-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical specifications table */}
            <div className="pt-6 border-t border-tw-outline-variant space-y-4">
              <h3 className="text-lg font-semibold text-tw-on-surface">
                Technical specifications
              </h3>
              <dl className="divide-y divide-tw-outline-variant border-y border-tw-outline-variant">
                {item.specs.map((spec) => (
                  <div key={spec.label} className="py-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <dt className="text-tw-on-surface-variant">{spec.label}</dt>
                    <dd className="tabular-mono text-tw-on-surface font-medium sm:text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
                <div className="py-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  <dt className="text-tw-on-surface-variant">Guild warranty</dt>
                  <dd className="text-tw-on-surface font-medium sm:text-right">{item.warranty}</dd>
                </div>
              </dl>
            </div>

            {/* Homeowner reviews */}
            <div className="pt-6 border-t border-tw-outline-variant space-y-4">
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold text-tw-on-surface">
                  Verified homeowner reviews
                </h3>
                <span className="tabular-mono text-sm text-tw-on-surface-variant">
                  {item.rating.toFixed(2)} avg · {item.reviewCount} reviews
                </span>
              </div>

              <div className="space-y-4">
                {item.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-5 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-tw-on-surface-variant">
                      <span>
                        <strong className="text-tw-on-surface font-semibold">{rev.author}</strong> · {rev.neighborhood} · {rev.date}
                      </span>
                      <span className="tabular-mono font-medium text-tw-primary">
                        {rev.rating.toFixed(1)} / 5.0
                      </span>
                    </div>
                    <p className="text-xs text-tw-on-surface-variant">
                      Completed: {rev.workPerformed}
                    </p>
                    <p className="text-sm leading-6 text-tw-on-surface">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 columns: Contiguous sticky purchase / booking module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="p-6 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-6">
              {/* Header & pricing */}
              <div className="space-y-2 pb-5 border-b border-tw-outline-variant">
                <div className="flex items-center flex-wrap gap-x-2 text-xs text-tw-on-surface-variant">
                  <span className="capitalize font-medium text-tw-primary">{item.trade}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-mono">{item.sku}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-mono">{item.rating.toFixed(2)} ({item.reviewCount} reviews)</span>
                </div>

                <h1 className="font-display text-[28px] leading-[34px] font-semibold text-tw-on-surface">
                  {item.title}
                </h1>

                <div className="pt-1 flex items-baseline gap-3">
                  <span className="tabular-mono text-2xl font-semibold text-tw-on-surface">
                    ${selectedVariant.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-tw-on-surface-variant">
                    {effectiveCallout === 0
                      ? 'Flat call-out fee waived ($0)'
                      : `+$${effectiveCallout} flat call-out fee`}
                  </span>
                </div>
              </div>

              {/* Variant selector */}
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-tw-on-surface-variant">
                  Select scope or configuration
                </p>
                <div className="space-y-2">
                  {item.variants.map((variant) => {
                    const active = variant.id === selectedVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`w-full text-left p-3.5 rounded-[6px] border cursor-pointer ${
                          active
                            ? 'border-tw-primary bg-tw-surface-low'
                            : 'border-tw-outline-variant bg-tw-surface-lowest hover:border-tw-outline'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-tw-on-surface">
                            {variant.label}
                          </span>
                          <span className="tabular-mono text-sm font-medium text-tw-on-surface shrink-0">
                            ${variant.price.toLocaleString()}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-tw-on-surface-variant">
                          {variant.detail} · <span className="tabular-mono">{variant.duration}</span>
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pro assignment selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-tw-on-surface-variant">
                    {selectedVariant.includesInstall
                      ? 'Assign guild tradesperson'
                      : 'Fulfilling guild studio'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onViewPro(selectedPro.id)}
                    className="text-xs font-medium text-tw-primary hover:underline cursor-pointer"
                  >
                    View profile
                  </button>
                </div>

                <div className="space-y-2">
                  {tradePros.map((pro) => {
                    const active = pro.id === selectedPro.id;
                    return (
                      <button
                        key={pro.id}
                        type="button"
                        onClick={() => {
                          setSelectedProId(pro.id);
                          setVisitWindow(pro.nextVisitWindow);
                        }}
                        className={`w-full text-left p-3 rounded-[6px] border flex items-center justify-between gap-3 cursor-pointer ${
                          active
                            ? 'border-tw-primary bg-tw-surface-low'
                            : 'border-tw-outline-variant hover:border-tw-outline'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-full bg-tw-primary text-tw-on-primary font-display font-semibold text-sm flex items-center justify-center shrink-0">
                            {pro.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-tw-on-surface truncate">
                              {pro.name}
                            </p>
                            <p className="text-xs text-tw-on-surface-variant truncate">
                              {pro.role} · <span className="tabular-mono">{pro.rating.toFixed(2)}</span>
                            </p>
                          </div>
                        </div>
                        <span
                          className={`tabular-mono text-xs shrink-0 ${
                            pro.urgentAvailable ? 'text-tw-secondary font-medium' : 'text-tw-on-surface-variant'
                          }`}
                        >
                          {pro.nextVisitWindow}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Visit window & quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 space-y-1.5">
                  <label htmlFor="visit-window-select" className="block text-xs font-medium text-tw-on-surface-variant">
                    {selectedVariant.includesInstall ? 'Visit window' : 'Delivery window'}
                  </label>
                  <div className="relative">
                    <Calendar
                      className="w-4 h-4 text-tw-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <select
                      id="visit-window-select"
                      value={visitWindow}
                      onChange={(e) => setVisitWindow(e.target.value)}
                      className="w-full h-10 pl-9 pr-3 text-xs tabular-mono rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface focus:border-tw-primary focus:outline-none cursor-pointer"
                    >
                      {VISIT_WINDOWS.map((win) => (
                        <option key={win} value={win}>
                          {win}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-tw-on-surface-variant">Quantity</span>
                  <div className="h-10 rounded-[6px] border border-tw-outline-variant flex items-center justify-between px-2">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-7 h-7 flex items-center justify-center text-tw-on-surface hover:bg-tw-surface-container rounded-[4px] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="tabular-mono text-sm font-medium text-tw-on-surface">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="w-7 h-7 flex items-center justify-center text-tw-on-surface hover:bg-tw-surface-container rounded-[4px] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleAdd(false)}
                  className={`w-full h-11 px-5 rounded-[6px] text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer ${
                    justAdded
                      ? 'bg-tw-success text-white'
                      : 'bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added to booking bag</span>
                    </>
                  ) : (
                    <span>
                      Add to booking · ${(lineSubtotal + effectiveCallout).toLocaleString()}
                    </span>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleAdd(true)}
                    className="h-10 px-4 rounded-[6px] border border-tw-primary text-tw-primary hover:bg-tw-surface-low text-sm font-medium cursor-pointer"
                  >
                    Book visit now
                  </button>
                  <button
                    type="button"
                    onClick={() => onMessagePro(selectedPro)}
                    className="h-10 px-4 rounded-[6px] border border-tw-outline-variant text-tw-on-surface hover:border-tw-outline text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Message pro</span>
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-tw-outline-variant flex items-start gap-2.5 text-xs text-tw-on-surface-variant">
                <ShieldCheck className="w-4 h-4 text-tw-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Pay on completion available. License <span className="tabular-mono text-tw-on-surface">{selectedPro.licenseNumber}</span> verified by the Tradewell guild.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact mobile sticky bottom bar (<= 64px) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-tw-surface-lowest border-t border-tw-outline-variant px-4 py-2.5 flex items-center justify-between gap-4">
        <div>
          <p className="tabular-mono text-base font-semibold text-tw-on-surface">
            ${(lineSubtotal + effectiveCallout).toLocaleString()}
          </p>
          <p className="tabular-mono text-[11px] text-tw-on-surface-variant truncate max-w-[160px]">
            {visitWindow}
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleAdd(false)}
          className="h-10 px-5 rounded-[6px] bg-tw-primary text-tw-on-primary text-sm font-medium whitespace-nowrap cursor-pointer"
        >
          {justAdded ? 'Added to bag' : 'Add to booking'}
        </button>
      </div>
    </div>
  );
}
