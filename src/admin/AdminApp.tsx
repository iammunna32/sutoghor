import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Users,
  FileEdit,
  Image,
  MessageSquare,
  Percent,
  Truck,
  Settings,
  ShieldCheck,
  Bell,
  Search,
  Globe,
  LogOut,
  Menu,
  X,
  Link2
} from 'lucide-react';
import { ShuttleLogoMark } from '../components/Illustrations';
import {
  type AdminSession,
  getActiveSession,
  touchSessionActivity,
  logoutAdmin,
  listOrders
} from './lib/adminDataService';
import { hasPermission } from './lib/permissions';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminProductsPage } from './pages/AdminProductsPage';
import { AdminCategoriesPage } from './pages/AdminCategoriesPage';
import { AdminMediaPage } from './pages/AdminMediaPage';
import { AdminOrdersPage } from './pages/AdminOrdersPage';
import { AdminStaffPage } from './pages/AdminStaffPage';
import { AdminSettingsPage } from './pages/AdminSettingsPage';
import { AdminContentPage } from './pages/AdminContentPage';
import { AdminCustomersPage } from './pages/AdminCustomersPage';
import { AdminDiscountsPage } from './pages/AdminDiscountsPage';
import { AdminDeliveryPage } from './pages/AdminDeliveryPage';
import { AdminReviewsMessagesPage } from './pages/AdminReviewsMessagesPage';
import { AdminMarketingPage } from './pages/AdminMarketingPage';

type AdminTab =
  | 'dashboard'
  | 'products'
  | 'categories'
  | 'orders'
  | 'customers'
  | 'content'
  | 'media'
  | 'reviews'
  | 'discounts'
  | 'delivery'
  | 'marketing'
  | 'settings'
  | 'staff';

class AdminTabErrorBoundary extends React.Component {
  declare props: { children: React.ReactNode; resetKey: string };
  declare state: { error: Error | null };
  declare setState: (next: { error: Error | null }) => void;

  constructor(props: { children: React.ReactNode; resetKey: string }) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidUpdate(prevProps: { resetKey: string }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }
  render() {
    if (this.state.error) {
      return (
        <div className="bg-bg border border-accent/40 rounded-card p-6 space-y-3 text-sm">
          <h2 className="font-display text-lg font-bold text-accent">Something went wrong in this section</h2>
          <p className="text-xs text-muted">{this.state.error.message}</p>
          <button
            type="button"
            onClick={() => this.setState({ error: null })}
            className="btn-secondary text-xs py-2 px-4"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function AdminApp() {
  const [session, setSession] = useState<AdminSession | null>(getActiveSession);
  const [lang, setLang] = useState<'bn' | 'en'>(session?.preferredLang || 'en');
  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [globalSearch, setGlobalSearch] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Add <meta name="robots" content="noindex, nofollow"> on all /admin pages
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    document.title = 'Suto Ghor Admin';
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  // Track staff activity for inactivity timeout
  useEffect(() => {
    if (!session) return;
    const onActivity = () => touchSessionActivity();
    window.addEventListener('pointerdown', onActivity, { passive: true });
    window.addEventListener('keydown', onActivity, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onActivity);
      window.removeEventListener('keydown', onActivity);
    };
  }, [session]);

  if (!session || session.mustChangePassword) {
    return (
      <AdminLoginPage
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'bn' ? 'en' : 'bn'))}
        onAuthenticated={(s) => {
          setSession(s);
          setActiveTab(hasPermission(s.role, 'orders.read') ? 'orders' : 'products');
        }}
        pendingPasswordChangeSession={session?.mustChangePassword ? session : null}
      />
    );
  }

  const pendingOrdersCount = hasPermission(session.role, 'orders.read')
    ? listOrders(session).filter((o) => o.status === 'pending').length
    : 0;

  const allNavItems: Array<{
    id: AdminTab;
    labelEn: string;
    labelBn: string;
    icon: React.ComponentType<{ className?: string }>;
    visible: boolean;
    phaseNote?: string;
  }> = [
    { id: 'dashboard', labelEn: 'Dashboard', labelBn: 'ড্যাশবোর্ড', icon: LayoutDashboard, visible: true },
    { id: 'products', labelEn: 'Products', labelBn: 'পণ্য', icon: Package, visible: hasPermission(session.role, 'products.read') },
    { id: 'categories', labelEn: 'Categories', labelBn: 'বিভাগ', icon: FolderTree, visible: hasPermission(session.role, 'categories.write') },
    { id: 'orders', labelEn: 'Orders', labelBn: 'অর্ডার', icon: ShoppingCart, visible: hasPermission(session.role, 'orders.read') },
    { id: 'media', labelEn: 'Media', labelBn: 'মিডিয়া', icon: Image, visible: hasPermission(session.role, 'media.read') },
    { id: 'content', labelEn: 'Website Content', labelBn: 'ওয়েবসাইট কনটেন্ট', icon: FileEdit, visible: hasPermission(session.role, 'content.write') },
    { id: 'customers', labelEn: 'Customers', labelBn: 'ক্রেতা', icon: Users, visible: hasPermission(session.role, 'customers.read') },
    { id: 'reviews', labelEn: 'Reviews & Messages', labelBn: 'রিভিউ ও বার্তা', icon: MessageSquare, visible: true },
    { id: 'discounts', labelEn: 'Discounts', labelBn: 'ডিসকাউন্ট', icon: Percent, visible: hasPermission(session.role, 'settings.basic') },
    { id: 'delivery', labelEn: 'Delivery', labelBn: 'ডেলিভারি', icon: Truck, visible: hasPermission(session.role, 'settings.basic') },
    { id: 'marketing', labelEn: 'Links & Emails', labelBn: 'লিঙ্ক ও ইমেইল', icon: Link2, visible: hasPermission(session.role, 'content.write') },
    { id: 'settings', labelEn: 'Settings', labelBn: 'সেটিংস', icon: Settings, visible: true },
    { id: 'staff', labelEn: 'Staff', labelBn: 'স্টাফ', icon: ShieldCheck, visible: hasPermission(session.role, 'staff.manage') }
  ];
  const navItems = allNavItems.filter((item) => item.visible);

  const mobileTabs = navItems.filter((n) =>
    ['dashboard', 'orders', 'products', 'media', 'settings'].includes(n.id)
  ).slice(0, 5);

  const renderContent = () => {
    if (activeTab === 'products') {
      return <AdminProductsPage session={session} lang={lang} globalSearch={globalSearch} />;
    }
    if (activeTab === 'categories') {
      return <AdminCategoriesPage session={session} lang={lang} />;
    }
    if (activeTab === 'media') {
      return <AdminMediaPage session={session} lang={lang} globalSearch={globalSearch} />;
    }
    if (activeTab === 'orders') {
      return <AdminOrdersPage session={session} lang={lang} globalSearch={globalSearch} />;
    }
    if (activeTab === 'content') {
      return <AdminContentPage session={session} lang={lang} />;
    }
    if (activeTab === 'customers') {
      return <AdminCustomersPage session={session} lang={lang} globalSearch={globalSearch} />;
    }
    if (activeTab === 'reviews') {
      return <AdminReviewsMessagesPage session={session} lang={lang} />;
    }
    if (activeTab === 'discounts') {
      return <AdminDiscountsPage session={session} lang={lang} />;
    }
    if (activeTab === 'delivery') {
      return <AdminDeliveryPage session={session} lang={lang} />;
    }
    if (activeTab === 'marketing') {
      return <AdminMarketingPage session={session} lang={lang} />;
    }
    if (activeTab === 'staff') {
      return <AdminStaffPage session={session} lang={lang} />;
    }
    if (activeTab === 'settings') {
      return (
        <AdminSettingsPage
          session={session}
          lang={lang}
          onLogout={() => setSession(null)}
        />
      );
    }
    return <AdminDashboardPage session={session} lang={lang} />;
  };

  return (
    <div className="min-h-screen bg-bg-alt/40 text-ink flex overflow-x-clip">
      {/* Desktop Sidebar + Mobile Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-ink/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-primary text-bg flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 overflow-y-auto space-y-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="p-1 rounded-lg bg-bg">
                <ShuttleLogoMark className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span lang="bn" className="font-bangla-display text-xl leading-[1.3]">সুতো ঘর</span>
                  <span lang="en" className="font-english-body text-[10px] uppercase tracking-wider text-bg/75">Suto Ghor</span>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-highlight block">Admin</span>
              </div>
            </Link>
            <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden p-1.5" aria-label="Close menu">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition-colors ${
                    active ? 'bg-highlight text-ink' : 'text-bg/85 hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{lang === 'bn' ? item.labelBn : item.labelEn}</span>
                  </span>
                  {item.id === 'orders' && pendingOrdersCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-pill bg-accent text-white text-[10px]">
                      {pendingOrdersCount}
                    </span>
                  )}
                  {item.phaseNote && (
                    <span className="text-[9px] opacity-65">{item.phaseNote}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/15 flex items-center justify-between gap-2 text-xs">
          <div className="min-w-0">
            <p className="font-semibold truncate">{session.fullName}</p>
            <p className="text-[10px] text-bg/70 truncate">@{session.username} · {session.role}</p>
          </div>
          <button
            type="button"
            onClick={async () => {
              await logoutAdmin(false);
              setSession(null);
            }}
            aria-label="Sign out"
            className="p-2 rounded-lg hover:bg-white/10 shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col pb-20 lg:pb-6">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-bg/95 backdrop-blur-md border-b border-line px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-primary hover:bg-bg-alt shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder={lang === 'bn' ? 'পণ্য, অর্ডার #, বা ফোন খুঁজুন...' : 'Search products, order #, or phone...'}
                className="w-full min-h-[40px] pl-9 pr-3 rounded-pill bg-bg-alt border border-line text-xs sm:text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              aria-label="Order notifications"
              className="relative w-10 h-10 rounded-full border border-line bg-bg flex items-center justify-center text-primary"
            >
              <Bell className="w-4 h-4" />
              {pendingOrdersCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center">
                  {pendingOrdersCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setLang((l) => (l === 'bn' ? 'en' : 'bn'))}
              className="min-h-[40px] px-3 rounded-pill border border-line bg-bg text-xs font-semibold text-primary inline-flex items-center gap-1"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'EN' : 'বাংলা'}</span>
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-6 max-w-6xl w-full mx-auto">
          <AdminTabErrorBoundary resetKey={activeTab}>
            {renderContent()}
          </AdminTabErrorBoundary>
        </main>
      </div>

      {/* Mobile Bottom Navigation (390px-friendly) */}
      <nav
        aria-label="Admin mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-bg border-t border-line px-2 py-1.5 flex items-center justify-around"
      >
        {mobileTabs.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`min-h-[44px] px-2 flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${
                active ? 'text-accent' : 'text-muted'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{lang === 'bn' ? item.labelBn : item.labelEn}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
