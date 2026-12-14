import { Moon, Sun } from 'lucide-react';
import { ActiveView } from '../types';

interface FooterProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onNavigate: (view: ActiveView) => void;
}

export function Footer({ darkMode, onToggleTheme, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-tw-outline-variant bg-tw-surface-low text-tw-on-surface-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-tw-outline-variant">
          <div className="md:col-span-5 space-y-2.5">
            <p className="font-display text-2xl font-semibold text-tw-on-surface">Tradewell</p>
            <p className="text-sm leading-6 max-w-sm">
              Local guild platform connecting homeowners with state-licensed plumbers, electricians, and mineral painters alongside solid architectural materials.
            </p>
            <p className="text-xs text-tw-outline">
              Serving Portland, Laurelhurst, Sellwood, Irvington, and the Willamette Valley.
            </p>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <p className="text-xs font-medium text-tw-on-surface">Catalog</p>
              <ul className="space-y-1.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'services' })}
                    className="hover:text-tw-primary cursor-pointer"
                  >
                    Fixed-price services
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'materials' })}
                    className="hover:text-tw-primary cursor-pointer"
                  >
                    Fixtures &amp; kits
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'pros' })}
                    className="hover:text-tw-primary cursor-pointer"
                  >
                    Licensed pros
                  </button>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-tw-on-surface">Bookings</p>
              <ul className="space-y-1.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'track' })}
                    className="hover:text-tw-primary cursor-pointer"
                  >
                    Track active visit
                  </button>
                </li>
                <li>
                  <span className="text-xs text-tw-outline">Guild code: GUILD10</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-4">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-[6px] border border-tw-outline-variant bg-tw-surface-lowest text-tw-on-surface hover:border-tw-outline self-start md:self-auto cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sunlit light mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Evening dark mode</span>
                </>
              )}
            </button>
            <p className="tabular-mono text-xs text-tw-outline">
              Dispatch: Mon–Sat, 7:00 AM–6:30 PM
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-tw-outline">
          <p>© 2026 Tradewell Guild Services. All workmanship licensed &amp; bonded.</p>
          <p>Transparent flat call-out fees · Zero surprise add-ons</p>
        </div>
      </div>
    </footer>
  );
}
