import { useEffect, useState } from 'react';
import { BookingBagDrawer, calculateBagTotals } from './components/BookingBagDrawer';
import { BookingTrackerView } from './components/BookingTrackerView';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutView } from './components/CheckoutView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ItemDetailView } from './components/ItemDetailView';
import { MessageProModal } from './components/MessageProModal';
import { ProsSection } from './components/ProsSection';
import { CATALOG_ITEMS, INITIAL_DEMO_BOOKING, PROS } from './data/catalog';
import {
  ActiveView,
  BookingBagItem,
  BookingCustomerDetails,
  BookingRecord,
  BookingStepStatus,
  CatalogItem,
  CatalogKind,
  Pro,
  ProMessage,
  TradeCategory,
} from './types';

const STORAGE_KEYS = {
  bag: 'tradewell_bag_v1',
  bookings: 'tradewell_bookings_v1',
  messages: 'tradewell_messages_v1',
  theme: 'tradewell_theme_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>({ type: 'home' });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrade, setSelectedTrade] = useState<TradeCategory | 'all'>('all');
  const [selectedKind, setSelectedKind] = useState<CatalogKind | 'all'>('all');

  const [bagItems, setBagItems] = useState<BookingBagItem[]>(() =>
    readStorage<BookingBagItem[]>(STORAGE_KEYS.bag, []),
  );
  const [bagOpen, setBagOpen] = useState(false);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    readStorage<BookingRecord[]>(STORAGE_KEYS.bookings, [INITIAL_DEMO_BOOKING]),
  );
  const [activeBookingId, setActiveBookingId] = useState<string>(
    () => readStorage<BookingRecord[]>(STORAGE_KEYS.bookings, [INITIAL_DEMO_BOOKING])[0]?.id ?? INITIAL_DEMO_BOOKING.id,
  );

  const [messagingPro, setMessagingPro] = useState<Pro | null>(null);
  const [messagesByPro, setMessagesByPro] = useState<Record<string, ProMessage[]>>(() =>
    readStorage<Record<string, ProMessage[]>>(STORAGE_KEYS.messages, {}),
  );

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = readStorage<string>(STORAGE_KEYS.theme, 'light');
    return saved === 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(darkMode ? 'dark' : 'light'));
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bagItems));
    } catch {
      // ignore
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messagesByPro));
    } catch {
      // ignore
    }
  }, [messagesByPro]);

  const navigate = (view: ActiveView) => {
    if (view.type === 'services') {
      setSelectedKind('service');
    } else if (view.type === 'materials') {
      setSelectedKind('material');
    } else if (view.type === 'home') {
      setSelectedKind('all');
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToBag = ({
    item,
    variantId,
    proId,
    visitWindow,
    quantity,
    openCheckout = false,
  }: {
    item: CatalogItem;
    variantId: string;
    proId: string;
    visitWindow: string;
    quantity: number;
    openCheckout?: boolean;
  }) => {
    const variant = item.variants.find((v) => v.id === variantId) ?? item.variants[0];
    const pro = PROS.find((p) => p.id === proId) ?? PROS[0];
    const key = `${item.id}__${variant.id}__${pro.id}`;

    setBagItems((prev) => {
      const existing = prev.find((b) => b.key === key);
      if (existing) {
        return prev.map((b) =>
          b.key === key ? { ...b, quantity: b.quantity + quantity, visitWindow } : b,
        );
      }
      return [
        ...prev,
        {
          key,
          itemId: item.id,
          title: item.title,
          trade: item.trade,
          kind: item.kind,
          image: item.image,
          variantId: variant.id,
          variantLabel: variant.label,
          unitPrice: variant.price,
          calloutFee: variant.includesInstall ? item.calloutFee : 0,
          quantity,
          proId: pro.id,
          proName: pro.name,
          visitWindow,
        },
      ];
    });

    setRecentlyAddedId(item.id);
    window.setTimeout(() => setRecentlyAddedId(null), 1500);

    if (openCheckout) {
      setBagOpen(false);
      navigate({ type: 'checkout' });
    } else {
      setBagOpen(true);
    }
  };

  const handleQuickAdd = (item: CatalogItem) => {
    const defaultPro = PROS.find((p) => p.id === item.recommendedProIds[0]) ?? PROS[0];
    handleAddToBag({
      item,
      variantId: item.variants[0].id,
      proId: defaultPro.id,
      visitWindow: item.nextWindow,
      quantity: 1,
    });
  };

  const handleUpdateQty = (key: string, qty: number) => {
    if (qty <= 0) {
      setBagItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setBagItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: qty } : item)),
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleApplyPromo = (code: string) => {
    if (code === 'GUILD10') {
      setPromoCode('GUILD10');
      return true;
    }
    return false;
  };

  const handleConfirmBooking = (customer: BookingCustomerDetails) => {
    const { subtotal, calloutFee, discount, total } = calculateBagTotals(bagItems, promoCode);
    const primaryItem = bagItems[0];
    const assignedPro = PROS.find((p) => p.id === primaryItem.proId) ?? PROS[0];
    const randomNum = Math.floor(4900 + Math.random() * 4000);
    const bookingId = `TW-2026-${randomNum}`;
    const nowLabel = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

    const newBooking: BookingRecord = {
      id: bookingId,
      createdAt: `Today, ${nowLabel}`,
      status: 'confirmed',
      etaText: `Scheduled · ${primaryItem.visitWindow}`,
      visitWindow: primaryItem.visitWindow,
      proId: assignedPro.id,
      proName: assignedPro.name,
      proRole: assignedPro.role,
      proLicense: assignedPro.licenseNumber,
      items: [...bagItems],
      subtotal,
      calloutFee,
      discount,
      tax: 0,
      total,
      customer,
      timelineNotes: {
        confirmed: `Booking ${bookingId} confirmed with locked flat pricing for ${customer.streetAddress}.`,
        assigned: `${assignedPro.name} (${assignedPro.licenseNumber}) reviewed your notes and staged parts for your visit.`,
        en_route: `${assignedPro.name} is en route — arriving within ${primaryItem.visitWindow}.`,
        in_progress: `Work underway on ${primaryItem.title}. Pressure and safety checks follow completion.`,
        completed: `Job signed off by ${customer.fullName}. 2-year Tradewell guild warranty issued.`,
      },
    };

    setBookings((prev) => [newBooking, ...prev]);
    setActiveBookingId(bookingId);
    setBagItems([]);
    setPromoCode(null);
    navigate({ type: 'track', bookingId });
  };

  const handleAdvanceStatus = (bookingId: string) => {
    const order: BookingStepStatus[] = [
      'confirmed',
      'assigned',
      'en_route',
      'in_progress',
      'completed',
    ];
    const etaLabels: Record<BookingStepStatus, string> = {
      confirmed: 'Visit window locked',
      assigned: 'Parts staged at shop',
      en_route: '14 min away (live GPS)',
      in_progress: 'On site · Est. 45 min remaining',
      completed: 'Signed off & warrantied',
    };

    setBookings((prev) =>
      prev.map((booking) => {
        if (booking.id !== bookingId) return booking;
        const idx = order.indexOf(booking.status);
        const nextStatus = order[(idx + 1) % order.length];
        return {
          ...booking,
          status: nextStatus,
          etaText: etaLabels[nextStatus],
        };
      }),
    );
  };

  const handleSendMessage = (proId: string, text: string) => {
    const pro = PROS.find((p) => p.id === proId);
    const timestamp = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const homeownerMsg: ProMessage = {
      id: `m-${Date.now()}`,
      sender: 'homeowner',
      text,
      timestamp,
    };

    setMessagesByPro((prev) => ({
      ...prev,
      [proId]: [...(prev[proId] ?? []), homeownerMsg],
    }));

    window.setTimeout(() => {
      const reply: ProMessage = {
        id: `m-${Date.now() + 1}`,
        sender: 'pro',
        text: `Thanks for reaching out—I have a ${pro?.nextVisitWindow ?? 'visit window'} open and can bring the right fittings straight to the job. Let me know if you want to lock that slot in.`,
        timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      };
      setMessagesByPro((prev) => ({
        ...prev,
        [proId]: [...(prev[proId] ?? []), reply],
      }));
    }, 650);
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const selectedItem =
    activeView.type === 'item'
      ? CATALOG_ITEMS.find((i) => i.id === activeView.itemId)
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-tw-surface text-tw-on-surface">
      <Header
        activeView={activeView}
        bagCount={bagCount}
        onNavigate={navigate}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        {(activeView.type === 'home' ||
          activeView.type === 'services' ||
          activeView.type === 'materials') && (
          <>
            {activeView.type === 'home' && (
              <HeroSection
                onSearchSubmit={(q) => {
                  setSearchQuery(q);
                  document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                onSelectTrade={(trade) => {
                  setSelectedTrade(trade);
                  document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                onBrowsePros={() => navigate({ type: 'pros' })}
              />
            )}

            <CatalogSection
              items={CATALOG_ITEMS}
              pros={PROS}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedTrade={selectedTrade}
              onTradeChange={setSelectedTrade}
              selectedKind={selectedKind}
              onKindChange={setSelectedKind}
              heading={
                activeView.type === 'services'
                  ? 'Fixed-price trade services'
                  : activeView.type === 'materials'
                    ? 'Architectural fixtures & mineral kits'
                    : 'Featured services & guild materials'
              }
              subheading={
                activeView.type === 'materials'
                  ? 'Solid unlacquered brass hardware and zero-VOC mineral limewash kits—shipped next day or installed during a booked visit.'
                  : 'Transparent scope, verified licensing, and flat upfront pricing across plumbing, electrical, and painting.'
              }
              onOpenItem={(itemId) => navigate({ type: 'item', itemId })}
              onQuickAdd={handleQuickAdd}
              recentlyAddedId={recentlyAddedId}
            />

            {activeView.type === 'home' && (
              <ProsSection
                pros={PROS}
                items={CATALOG_ITEMS}
                onSelectPro={(proId) => navigate({ type: 'pros', selectedProId: proId })}
                onOpenItem={(itemId) => navigate({ type: 'item', itemId })}
                onMessagePro={(pro) => setMessagingPro(pro)}
                onBookWithPro={(pro, item) =>
                  handleAddToBag({
                    item,
                    variantId: item.variants[0].id,
                    proId: pro.id,
                    visitWindow: pro.nextVisitWindow,
                    quantity: 1,
                    openCheckout: true,
                  })
                }
              />
            )}
          </>
        )}

        {activeView.type === 'item' && selectedItem && (
          <ItemDetailView
            item={selectedItem}
            pros={PROS}
            onBack={() => navigate({ type: 'home' })}
            onAddToBag={handleAddToBag}
            onViewPro={(proId) => navigate({ type: 'pros', selectedProId: proId })}
            onMessagePro={(pro) => setMessagingPro(pro)}
          />
        )}

        {activeView.type === 'pros' && (
          <ProsSection
            pros={PROS}
            items={CATALOG_ITEMS}
            selectedProId={activeView.selectedProId}
            onSelectPro={(proId) => navigate({ type: 'pros', selectedProId: proId })}
            onOpenItem={(itemId) => navigate({ type: 'item', itemId })}
            onMessagePro={(pro) => setMessagingPro(pro)}
            onBookWithPro={(pro, item) =>
              handleAddToBag({
                item,
                variantId: item.variants[0].id,
                proId: pro.id,
                visitWindow: pro.nextVisitWindow,
                quantity: 1,
                openCheckout: true,
              })
            }
          />
        )}

        {activeView.type === 'checkout' && (
          <CheckoutView
            items={bagItems}
            promoCode={promoCode}
            onBack={() => navigate({ type: 'home' })}
            onConfirmBooking={handleConfirmBooking}
          />
        )}

        {activeView.type === 'track' && (
          <BookingTrackerView
            bookings={bookings}
            activeBookingId={activeView.bookingId ?? activeBookingId}
            pros={PROS}
            onSelectBooking={(id) => {
              setActiveBookingId(id);
              setActiveView({ type: 'track', bookingId: id });
            }}
            onAdvanceStatus={handleAdvanceStatus}
            onMessagePro={(pro) => setMessagingPro(pro)}
            onBrowseCatalog={() => navigate({ type: 'home' })}
          />
        )}
      </main>

      <Footer
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        onNavigate={navigate}
      />

      <BookingBagDrawer
        open={bagOpen}
        items={bagItems}
        promoCode={promoCode}
        onApplyPromo={handleApplyPromo}
        onClearPromo={() => setPromoCode(null)}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setBagOpen(false);
          navigate({ type: 'checkout' });
        }}
      />

      <MessageProModal
        pro={messagingPro}
        messages={messagingPro ? messagesByPro[messagingPro.id] ?? [] : []}
        onClose={() => setMessagingPro(null)}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}
