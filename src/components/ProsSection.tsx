import { ArrowLeft, Calendar, Check, MessageSquare, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { CatalogItem, Pro, TradeCategory } from '../types';

interface ProsSectionProps {
  pros: Pro[];
  items: CatalogItem[];
  selectedProId?: string;
  onSelectPro: (proId?: string) => void;
  onOpenItem: (itemId: string) => void;
  onMessagePro: (pro: Pro) => void;
  onBookWithPro: (pro: Pro, item: CatalogItem) => void;
}

const AVATAR_TONES: Record<Pro['avatarTone'], string> = {
  olive: 'bg-tw-primary text-tw-on-primary',
  amber: 'bg-tw-secondary text-tw-on-secondary',
  stone: 'bg-tw-inverse-surface text-tw-inverse-on-surface',
  plum: 'bg-tw-tertiary text-tw-on-tertiary',
};

export function ProsSection({
  pros,
  items,
  selectedProId,
  onSelectPro,
  onOpenItem,
  onMessagePro,
  onBookWithPro,
}: ProsSectionProps) {
  const [tradeFilter, setTradeFilter] = useState<TradeCategory | 'all'>('all');

  const activePro = selectedProId ? pros.find((p) => p.id === selectedProId) : undefined;

  if (activePro) {
    const proServices = items.filter(
      (item) => item.recommendedProIds.includes(activePro.id) || item.trade === activePro.trade,
    );

    return (
      <section className="py-10 bg-tw-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <button
            type="button"
            onClick={() => onSelectPro(undefined)}
            className="inline-flex items-center gap-2 text-sm font-medium text-tw-on-surface-variant hover:text-tw-primary cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All guild pros</span>
          </button>

          {/* Asymmetric 12-column Pro profile: 4-col sticky credential rail + 8-col dossier */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-24 p-6 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-5">
              <div className="flex items-center gap-4">
                <div
                  className={`w-16 h-16 rounded-full font-display text-2xl font-semibold flex items-center justify-center shrink-0 ${AVATAR_TONES[activePro.avatarTone]}`}
                >
                  {activePro.initials}
                </div>
                <div>
                  <h1 className="font-display text-[28px] leading-[32px] font-semibold text-tw-on-surface">
                    {activePro.name}
                  </h1>
                  <p className="text-sm text-tw-on-surface-variant">{activePro.role}</p>
                </div>
              </div>

              <dl className="divide-y divide-tw-outline-variant border-y border-tw-outline-variant text-sm">
                <div className="py-2.5 flex justify-between gap-2">
                  <dt className="text-tw-on-surface-variant">Hourly rate</dt>
                  <dd className="tabular-mono font-medium text-tw-on-surface">${activePro.hourlyRate}/hr</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-2">
                  <dt className="text-tw-on-surface-variant">Flat call-out fee</dt>
                  <dd className="tabular-mono font-medium text-tw-on-surface">${activePro.calloutFee}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-2">
                  <dt className="text-tw-on-surface-variant">Rating</dt>
                  <dd className="tabular-mono font-medium text-tw-on-surface">
                    {activePro.rating.toFixed(2)} ({activePro.reviewCount} reviews)
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-2">
                  <dt className="text-tw-on-surface-variant">License ID</dt>
                  <dd className="tabular-mono font-medium text-tw-on-surface">{activePro.licenseNumber}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-2">
                  <dt className="text-tw-on-surface-variant">Completed jobs</dt>
                  <dd className="tabular-mono font-medium text-tw-on-surface">{activePro.completedJobs}</dd>
                </div>
              </dl>

              <div className="p-3.5 rounded-[6px] bg-tw-surface-low border border-tw-outline-variant space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-tw-on-surface-variant">
                  <Calendar className="w-3.5 h-3.5 text-tw-secondary" aria-hidden="true" />
                  <span>Next visit window</span>
                </div>
                <p className="tabular-mono text-sm font-medium text-tw-secondary">
                  {activePro.nextVisitWindow}
                </p>
              </div>

              <div className="space-y-2">
                {proServices[0] && (
                  <button
                    type="button"
                    onClick={() => onBookWithPro(activePro, proServices[0])}
                    className="w-full h-11 px-4 rounded-[6px] bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container text-sm font-medium cursor-pointer"
                  >
                    Book visit with {activePro.name.split(' ')[0]}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onMessagePro(activePro)}
                  className="w-full h-10 px-4 rounded-[6px] border border-tw-outline-variant text-tw-on-surface hover:border-tw-outline text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Message pro</span>
                </button>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-8">
              <div className="p-6 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-4">
                <div className="flex items-center gap-2 text-xs text-tw-primary font-medium">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Guild-verified · {activePro.yearsExperience} years in trade · {activePro.neighborhoods}</span>
                </div>
                <p className="text-base leading-6 text-tw-on-surface">{activePro.bio}</p>
                <div className="pt-2 border-t border-tw-outline-variant flex flex-wrap gap-x-4 gap-y-2 text-sm text-tw-on-surface-variant">
                  {activePro.specialties.map((spec) => (
                    <span key={spec} className="inline-flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-tw-primary" aria-hidden="true" />
                      <span>{spec}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Fixed-price packages offered by this Pro */}
              <div className="space-y-4">
                <h2 className="font-display text-[28px] leading-[34px] font-semibold text-tw-on-surface">
                  Fixed-price services &amp; installs
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {proServices.map((service) => (
                    <div
                      key={service.id}
                      className="p-5 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant hover:border-tw-primary flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <p className="text-xs text-tw-on-surface-variant">
                          {service.kind === 'service' ? 'Fixed service' : 'Material + install'} ·{' '}
                          <span className="tabular-mono">{service.duration}</span>
                        </p>
                        <h3 className="text-base font-semibold text-tw-on-surface">{service.title}</h3>
                        <p className="text-sm text-tw-on-surface-variant line-clamp-2">{service.summary}</p>
                      </div>
                      <div className="pt-3 border-t border-tw-outline-variant flex items-center justify-between gap-2">
                        <span className="tabular-mono text-base font-semibold text-tw-on-surface">
                          ${service.basePrice.toLocaleString()}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenItem(service.id)}
                            className="px-3 py-1.5 text-xs font-medium rounded-[6px] border border-tw-outline-variant text-tw-on-surface hover:border-tw-outline cursor-pointer"
                          >
                            View details
                          </button>
                          <button
                            type="button"
                            onClick={() => onBookWithPro(activePro, service)}
                            className="px-3 py-1.5 text-xs font-medium rounded-[6px] bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container cursor-pointer"
                          >
                            Book visit
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="space-y-4">
                <h2 className="font-display text-[28px] leading-[34px] font-semibold text-tw-on-surface">
                  Recent homeowner reviews
                </h2>
                <div className="space-y-4">
                  {activePro.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-5 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-tw-on-surface-variant">
                        <span>
                          <strong className="text-tw-on-surface font-semibold">{rev.author}</strong> · {rev.neighborhood} · {rev.date}
                        </span>
                        <span className="tabular-mono text-tw-primary font-medium">{rev.rating.toFixed(1)} / 5.0</span>
                      </div>
                      <p className="text-xs text-tw-on-surface-variant">Job: {rev.workPerformed}</p>
                      <p className="text-sm leading-6 text-tw-on-surface">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const filteredPros =
    tradeFilter === 'all' ? pros : pros.filter((pro) => pro.trade === tradeFilter);

  return (
    <section className="py-12 bg-tw-surface-low border-t border-tw-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-display text-[28px] leading-[34px] sm:text-[36px] sm:leading-[42px] font-semibold tracking-[-0.25px] text-tw-on-surface">
              Vetted local guild pros
            </h2>
            <p className="text-sm sm:text-base text-tw-on-surface-variant max-w-2xl">
              Every Tradewell tradesperson is state-licensed, insured, and publishes their real hourly rate and next open visit window.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-[6px] bg-tw-surface-container border border-tw-outline-variant self-start">
            {(
              [
                { id: 'all', label: 'All trades' },
                { id: 'plumbing', label: 'Plumbing' },
                { id: 'electrical', label: 'Electrical' },
                { id: 'painting', label: 'Painting' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTradeFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[4px] whitespace-nowrap cursor-pointer ${
                  tradeFilter === tab.id
                    ? 'bg-tw-primary text-tw-on-primary'
                    : 'text-tw-on-surface-variant hover:text-tw-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPros.map((pro) => (
            <article
              key={pro.id}
              className="p-5 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant hover:border-tw-primary flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full font-display text-lg font-semibold flex items-center justify-center shrink-0 ${AVATAR_TONES[pro.avatarTone]}`}
                    >
                      {pro.initials}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-tw-on-surface">{pro.name}</h3>
                      <p className="text-xs text-tw-on-surface-variant">
                        {pro.role} · <span className="tabular-mono">{pro.licenseNumber}</span>
                      </p>
                    </div>
                  </div>
                  <span className="tabular-mono text-sm font-semibold text-tw-on-surface shrink-0">
                    ${pro.hourlyRate}/hr
                  </span>
                </div>

                <p className="text-sm leading-[21px] text-tw-on-surface-variant line-clamp-3">
                  {pro.bio}
                </p>

                <div className="text-xs text-tw-on-surface-variant space-y-1">
                  <p>
                    <span className="tabular-mono font-medium text-tw-on-surface">{pro.rating.toFixed(2)}</span> ·{' '}
                    <span className="tabular-mono">{pro.reviewCount} reviews</span> ·{' '}
                    <span className="tabular-mono">{pro.completedJobs} jobs</span>
                  </p>
                  <p>
                    Next window:{' '}
                    <span
                      className={`tabular-mono font-medium ${
                        pro.urgentAvailable ? 'text-tw-secondary' : 'text-tw-on-surface'
                      }`}
                    >
                      {pro.nextVisitWindow}
                    </span>
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-tw-outline-variant grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onSelectPro(pro.id)}
                  className="py-2 px-3 text-xs font-medium rounded-[6px] bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container cursor-pointer"
                >
                  View profile
                </button>
                <button
                  type="button"
                  onClick={() => onMessagePro(pro)}
                  className="py-2 px-3 text-xs font-medium rounded-[6px] border border-tw-outline-variant text-tw-on-surface hover:border-tw-outline cursor-pointer"
                >
                  Message pro
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
