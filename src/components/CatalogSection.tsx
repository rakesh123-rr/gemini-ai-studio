import { Check, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AvailabilityWindow, CatalogItem, CatalogKind, Pro, TradeCategory } from '../types';
import { TradeImage } from './TradeImage';

interface CatalogSectionProps {
  items: CatalogItem[];
  pros: Pro[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedTrade: TradeCategory | 'all';
  onTradeChange: (trade: TradeCategory | 'all') => void;
  selectedKind: CatalogKind | 'all';
  onKindChange: (kind: CatalogKind | 'all') => void;
  heading: string;
  subheading: string;
  onOpenItem: (itemId: string) => void;
  onQuickAdd: (item: CatalogItem) => void;
  recentlyAddedId: string | null;
}

type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'rating';

export function CatalogSection({
  items,
  pros,
  searchQuery,
  onSearchChange,
  selectedTrade,
  onTradeChange,
  selectedKind,
  onKindChange,
  heading,
  subheading,
  onOpenItem,
  onQuickAdd,
  recentlyAddedId,
}: CatalogSectionProps) {
  const [availability, setAvailability] = useState<AvailabilityWindow | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const proMap = useMemo(() => new Map(pros.map((p) => [p.id, p])), [pros]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = items.filter((item) => {
      if (selectedTrade !== 'all' && item.trade !== selectedTrade) return false;
      if (selectedKind !== 'all' && item.kind !== selectedKind) return false;
      if (availability === 'today' && item.availability !== 'today') return false;
      if (availability === '48h' && item.availability === 'week') return false;
      if (item.basePrice > maxPrice) return false;
      if (q) {
        const hay = `${item.title} ${item.summary} ${item.trade} ${item.sku} ${item.kind}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.basePrice - b.basePrice);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.basePrice - a.basePrice);
    if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [items, selectedTrade, selectedKind, availability, maxPrice, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedTrade !== 'all' ||
    selectedKind !== 'all' ||
    availability !== 'all' ||
    maxPrice < 3000 ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    onTradeChange('all');
    onKindChange('all');
    setAvailability('all');
    setMaxPrice(3000);
    onSearchChange('');
    setSortBy('recommended');
  };

  const filterPanel = (
    <div className="space-y-6">
      {/* Search inside rail */}
      <div className="space-y-2">
        <label htmlFor="catalog-search" className="block text-xs font-medium text-tw-on-surface-variant">
          Filter by keyword
        </label>
        <div className="relative">
          <Search
            className="w-4 h-4 text-tw-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="catalog-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Repiping, dimmer, brush..."
            className="w-full h-10 pl-9 pr-8 text-sm rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface placeholder:text-tw-outline focus:border-tw-primary focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-tw-outline hover:text-tw-on-surface cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Trade filter */}
      <div className="space-y-2 pt-4 border-t border-tw-outline-variant">
        <p className="text-xs font-medium text-tw-on-surface-variant">Trade</p>
        <div className="flex flex-col gap-1">
          {(
            [
              { id: 'all', label: 'All trades' },
              { id: 'plumbing', label: 'Plumbing' },
              { id: 'electrical', label: 'Electrical' },
              { id: 'painting', label: 'Painting' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onTradeChange(opt.id)}
              className={`w-full text-left px-3 py-2 text-sm rounded-[4px] flex items-center justify-between cursor-pointer ${
                selectedTrade === opt.id
                  ? 'bg-tw-primary text-tw-on-primary font-medium'
                  : 'text-tw-on-surface hover:bg-tw-surface-container'
              }`}
            >
              <span>{opt.label}</span>
              <span className="tabular-mono text-xs opacity-80">
                {opt.id === 'all'
                  ? items.length
                  : items.filter((i) => i.trade === opt.id).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Kind filter */}
      <div className="space-y-2 pt-4 border-t border-tw-outline-variant">
        <p className="text-xs font-medium text-tw-on-surface-variant">Catalog type</p>
        <div className="flex flex-col gap-1">
          {(
            [
              { id: 'all', label: 'Services & materials' },
              { id: 'service', label: 'Fixed-price services' },
              { id: 'material', label: 'Fixtures & kits' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onKindChange(opt.id)}
              className={`w-full text-left px-3 py-2 text-sm rounded-[4px] cursor-pointer ${
                selectedKind === opt.id
                  ? 'bg-tw-surface-variant text-tw-primary font-medium'
                  : 'text-tw-on-surface hover:bg-tw-surface-container'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Visit window availability */}
      <div className="space-y-2 pt-4 border-t border-tw-outline-variant">
        <p className="text-xs font-medium text-tw-on-surface-variant">Visit window</p>
        <div className="flex flex-col gap-1">
          {(
            [
              { id: 'all', label: 'Any visit window' },
              { id: 'today', label: 'Available today' },
              { id: '48h', label: 'Within 48 hours' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setAvailability(opt.id)}
              className={`w-full text-left px-3 py-2 text-sm rounded-[4px] cursor-pointer ${
                availability === opt.id
                  ? 'bg-tw-surface-variant text-tw-primary font-medium'
                  : 'text-tw-on-surface hover:bg-tw-surface-container'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price ceiling */}
      <div className="space-y-2 pt-4 border-t border-tw-outline-variant">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="price-ceiling" className="font-medium text-tw-on-surface-variant">
            Maximum price
          </label>
          <span className="tabular-mono text-tw-on-surface font-medium">
            {maxPrice >= 3000 ? 'Any' : `$${maxPrice.toLocaleString()}`}
          </span>
        </div>
        <input
          id="price-ceiling"
          type="range"
          min={200}
          max={3000}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-tw-primary cursor-pointer"
        />
        <div className="flex justify-between tabular-mono text-[11px] text-tw-outline">
          <span>$200</span>
          <span>$1,500</span>
          <span>$3,000+</span>
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full py-2 px-3 text-xs font-medium rounded-[6px] border border-tw-outline-variant text-tw-on-surface hover:border-tw-outline cursor-pointer"
        >
          Reset all filters
        </button>
      )}
    </div>
  );

  return (
    <section id="catalog-section" className="py-12 bg-tw-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header & sort bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-tw-outline-variant">
          <div className="space-y-1.5">
            <h2 className="font-display text-[28px] leading-[34px] sm:text-[36px] sm:leading-[42px] font-semibold tracking-[-0.25px] text-tw-on-surface">
              {heading}
            </h2>
            <p className="text-sm sm:text-base text-tw-on-surface-variant max-w-2xl">
              {subheading}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-[6px] border border-tw-outline-variant bg-tw-surface-lowest text-tw-on-surface hover:border-tw-outline cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="catalog-sort" className="text-xs text-tw-on-surface-variant whitespace-nowrap">
                Sort by
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 px-3 text-sm rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface focus:border-tw-primary focus:outline-none cursor-pointer"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="rating">Highest rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile filter panel */}
        {mobileFiltersOpen && (
          <div className="lg:hidden mt-6 p-5 rounded-[6px] bg-tw-surface-low border border-tw-outline-variant">
            {filterPanel}
          </div>
        )}

        {/* Asymmetric 12-column grid: 3-col rail + 9-col uniform product/service grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 p-5 rounded-[6px] bg-tw-surface-low border border-tw-outline-variant">
            {filterPanel}
          </aside>

          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-4 text-xs text-tw-on-surface-variant">
              <span>
                Showing <strong className="tabular-mono font-medium text-tw-on-surface">{filteredItems.length}</strong>{' '}
                {filteredItems.length === 1 ? 'listing' : 'listings'}
              </span>
              {selectedTrade !== 'all' && (
                <span className="capitalize">Filtered to {selectedTrade}</span>
              )}
            </div>

            {filteredItems.length === 0 ? (
              <div className="p-12 rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-center space-y-3">
                <p className="font-display text-2xl font-semibold text-tw-on-surface">
                  No matching services or materials
                </p>
                <p className="text-sm text-tw-on-surface-variant max-w-md mx-auto">
                  Try clearing a filter or searching by trade term such as copper, panel, brass, or limewash.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-2 px-4 py-2 text-sm font-medium rounded-[6px] bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredItems.map((item) => {
                  const leadPro = proMap.get(item.recommendedProIds[0]);
                  const isAdded = recentlyAddedId === item.id;

                  return (
                    <article
                      key={item.id}
                      className="flex flex-col rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant hover:border-tw-primary overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenItem(item.id)}
                        className="block text-left aspect-[4/3] w-full bg-tw-surface-low border-b border-tw-outline-variant overflow-hidden cursor-pointer"
                      >
                        <TradeImage
                          src={item.image}
                          alt={item.title}
                          trade={item.trade}
                          className="w-full h-full object-cover"
                        />
                      </button>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          {/* Clean unboxed metadata with dot separators */}
                          <div className="flex items-center flex-wrap gap-x-1.5 text-xs text-tw-on-surface-variant">
                            <span className="capitalize font-medium text-tw-primary">{item.trade}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.kind === 'service' ? 'Fixed service' : 'Material kit'}</span>
                            {item.urgentSlot && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-tw-secondary font-medium">Today slot</span>
                              </>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenItem(item.id)}
                            className="block text-left text-base font-semibold leading-[22px] text-tw-on-surface hover:text-tw-primary cursor-pointer"
                          >
                            {item.title}
                          </button>

                          <p className="text-sm leading-[21px] text-tw-on-surface-variant line-clamp-2">
                            {item.summary}
                          </p>
                        </div>

                        <div className="space-y-3 pt-3 border-t border-tw-outline-variant">
                          {/* Price and rating baseline */}
                          <div className="flex items-baseline justify-between gap-2">
                            <div>
                              <span className="tabular-mono text-base font-semibold text-tw-on-surface">
                                ${item.basePrice.toLocaleString()}
                              </span>
                              <span className="ml-1.5 text-xs text-tw-on-surface-variant">
                                {item.kind === 'service' ? 'fixed' : 'starting'}
                              </span>
                            </div>
                            <span className="tabular-mono text-xs text-tw-on-surface-variant">
                              {item.rating.toFixed(2)} ({item.reviewCount})
                            </span>
                          </div>

                          {/* Assigned lead pro line */}
                          {leadPro && (
                            <p className="text-xs text-tw-on-surface-variant truncate">
                              Lead pro: <span className="text-tw-on-surface font-medium">{leadPro.name}</span> ·{' '}
                              <span className="tabular-mono">{item.nextWindow}</span>
                            </p>
                          )}

                          {/* Actions */}
                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => onOpenItem(item.id)}
                              className="py-2 px-3 text-xs font-medium rounded-[6px] border border-tw-outline-variant text-tw-on-surface hover:border-tw-outline whitespace-nowrap cursor-pointer"
                            >
                              View details
                            </button>
                            <button
                              type="button"
                              onClick={() => onQuickAdd(item)}
                              className={`py-2 px-3 text-xs font-medium rounded-[6px] inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                                isAdded
                                  ? 'bg-tw-success text-white'
                                  : 'bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Add to bag</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
