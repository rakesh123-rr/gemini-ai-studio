import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { ActiveView } from '../types';

interface HeaderProps {
  activeView: ActiveView;
  bagCount: number;
  onNavigate: (view: ActiveView) => void;
  onOpenBag: () => void;
}

export function Header({ activeView, bagCount, onNavigate, onOpenBag }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ label: string; view: ActiveView; isActive: boolean }> = [
    {
      label: 'Services',
      view: { type: 'services' },
      isActive: activeView.type === 'services' || activeView.type === 'home',
    },
    {
      label: 'Materials',
      view: { type: 'materials' },
      isActive: activeView.type === 'materials',
    },
    {
      label: 'Pros',
      view: { type: 'pros' },
      isActive: activeView.type === 'pros',
    },
    {
      label: 'Track booking',
      view: { type: 'track' },
      isActive: activeView.type === 'track',
    },
  ];

  const handleNavClick = (view: ActiveView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-tw-surface border-b border-tw-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick({ type: 'home' })}
          className="font-display text-[28px] font-semibold tracking-tight text-tw-on-surface hover:text-tw-primary whitespace-nowrap shrink-0 cursor-pointer"
        >
          Tradewell
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.view)}
              className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                item.isActive
                  ? 'text-tw-primary border-tw-primary'
                  : 'text-tw-on-surface-variant border-transparent hover:text-tw-on-surface hover:border-tw-outline-variant'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (+ compact mobile nav trigger on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-[6px] bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={`Open booking bag with ${bagCount} items`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Booking bag</span>
            {bagCount > 0 && (
              <span className="tabular-mono text-xs px-1.5 py-0.5 rounded-[4px] bg-tw-primary-container text-tw-on-primary-container">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-tw-outline-variant text-tw-on-surface hover:border-tw-outline cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-tw-outline-variant bg-tw-surface-low px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.view)}
                className={`w-full text-left px-3 py-2.5 rounded-[4px] text-sm font-medium cursor-pointer ${
                  item.isActive
                    ? 'bg-tw-surface-variant text-tw-primary'
                    : 'text-tw-on-surface hover:bg-tw-surface-container'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
