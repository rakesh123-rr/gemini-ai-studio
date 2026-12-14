import { ArrowRight, Search } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { IMAGES } from '../data/catalog';
import { TradeCategory } from '../types';
import { TradeImage } from './TradeImage';

interface HeroSectionProps {
  onSearchSubmit: (query: string) => void;
  onSelectTrade: (trade: TradeCategory) => void;
  onBrowsePros: () => void;
}

export function HeroSection({
  onSearchSubmit,
  onSelectTrade,
  onBrowsePros,
}: HeroSectionProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit(query);
  };

  return (
    <section className="border-b border-tw-outline-variant bg-tw-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-xs font-medium text-tw-on-surface-variant">
                Portland &amp; Willamette Valley guild · Plumbers, electricians &amp; painters
              </p>

              <h1 className="font-display text-[34px] leading-[38px] sm:text-[44px] sm:leading-[48px] font-semibold tracking-[-0.5px] text-tw-on-surface">
                Vetted local tradespeople and architectural materials, booked with flat upfront pricing.
              </h1>

              <p className="text-base leading-6 text-tw-on-surface-variant max-w-xl">
                Book fixed-price copper repiping, 200A panel upgrades, and mineral limewash finishes directly with licensed guild pros—or order matching solid brass hardware delivered to your visit window.
              </p>

              {/* Inline catalog search */}
              <form onSubmit={handleSubmit} className="pt-1 flex flex-col sm:flex-row gap-2.5 max-w-xl">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-tw-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search copper repiping, brass faucet, limewash..."
                    aria-label="Search services and materials"
                    className="w-full h-11 pl-10 pr-4 text-sm rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface placeholder:text-tw-outline focus:border-tw-primary focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 px-5 rounded-[6px] bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book visit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            {/* Quiet trade quick-jump controls & secondary CTA */}
            <div className="pt-5 border-t border-tw-outline-variant flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-tw-on-surface-variant mr-1">Jump to trade:</span>
                {(['plumbing', 'electrical', 'painting'] as TradeCategory[]).map((trade) => (
                  <button
                    key={trade}
                    type="button"
                    onClick={() => onSelectTrade(trade)}
                    className="px-3 py-1.5 text-xs font-medium capitalize rounded-[4px] border border-tw-outline-variant bg-tw-surface-lowest text-tw-on-surface hover:border-tw-primary hover:text-tw-primary whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {trade}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onBrowsePros}
                className="text-sm font-medium text-tw-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                View licensed pros
              </button>
            </div>
          </div>

          {/* Right studio photograph */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-[6px] overflow-hidden border border-tw-outline-variant bg-tw-surface-low">
              <TradeImage
                src={IMAGES.heroCraft}
                alt="Sunlit renovated kitchen featuring warm mineral limewash plaster walls, exposed brushed copper pipework, and an unlacquered brass wall-mounted faucet"
                trade="plumbing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column guild assurance strip */}
        <div className="mt-10 pt-8 border-t border-tw-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="tabular-mono text-sm font-medium text-tw-primary">Flat call-out fee</p>
            <p className="text-sm text-tw-on-surface-variant">
              Upfront fixed pricing before work starts. Call-out waived on bookings over $500.
            </p>
          </div>
          <div className="space-y-1">
            <p className="tabular-mono text-sm font-medium text-tw-primary">State-licensed pros</p>
            <p className="text-sm text-tw-on-surface-variant">
              Every tradesperson carries verified trade licensing, bonding, and guild review history.
            </p>
          </div>
          <div className="space-y-1">
            <p className="tabular-mono text-sm font-medium text-tw-primary">2-year craft warranty</p>
            <p className="text-sm text-tw-on-surface-variant">
              Labor and guild-supplied architectural fixtures backed in writing on every receipt.
            </p>
          </div>
          <div className="space-y-1">
            <p className="tabular-mono text-sm font-medium text-tw-secondary">Today, 2:00–3:30 PM</p>
            <p className="text-sm text-tw-on-surface-variant">
              Same-day urgent visit windows open for plumbing and electrical bookings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
