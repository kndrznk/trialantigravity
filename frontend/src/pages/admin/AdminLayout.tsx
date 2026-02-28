import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    Users,
    ShoppingBag,
    WashingMachine,
    Settings,
    X,
    ChevronLeft,
    ChevronRight,
    LogOut,
    User,
    ExternalLink,
    Menu,
    Bell,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { DashboardContent } from './DashboardContent';
import { ProfileContent } from './ProfileContent';
import { UsersPage } from './UsersPage';

// ─── Placeholder tab contents ───────────────────────
const PlaceholderContent = ({ title }: { title: string }) => (
    <div className="flex flex-col items-center justify-center h-full text-slate-400 p-12">
        <WashingMachine className="w-16 h-16 mb-4 opacity-20" />
        <h3 className="text-lg font-semibold text-slate-600">{title}</h3>
        <p className="text-sm mt-1">Modul ini akan diimplementasikan pada workflow berikutnya.</p>
    </div>
);

// ─── Sidebar menu config ─────────────────────────────
const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, component: 'DashboardContent' },
    { id: 'users', label: 'Pengguna', icon: Users, component: 'UsersContent' },
    { id: 'orders', label: 'Pesanan', icon: ShoppingBag, component: 'OrdersContent' },
    { id: 'services', label: 'Layanan', icon: WashingMachine, component: 'ServicesContent' },
    { id: 'settings', label: 'Pengaturan', icon: Settings, component: 'SettingsContent' },
];

// ─── Tab content renderer ────────────────────────────
const TabContent = ({ component, title }: { component: string; title: string }) => {
    switch (component) {
        case 'DashboardContent':
            return <DashboardContent />;
        case 'ProfileContent':
            return <ProfileContent />;
        case 'UsersContent':
            return <UsersPage />;
        default:
            return <PlaceholderContent title={title} />;
    }
};

export const AdminLayout = () => {
    const navigate = useNavigate();
    const { user, tabs, activeTabId, isSidebarOpen, addTab, removeTab, setActiveTab, setSidebarOpen, logout } =
        useAppStore();

    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);
    const tabBarRef = useRef<HTMLDivElement>(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
                setProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleMenuClick = (item: (typeof menuItems)[0]) => {
        addTab({ id: item.id, title: item.label, component: item.component });
    };

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    const handleProfileTab = () => {
        addTab({ id: 'profile', title: 'Profil Saya', component: 'ProfileContent' });
        setProfileOpen(false);
    };

    const activeTab = tabs.find((t) => t.id === activeTabId);
    const initials = user?.name
        ? user.name
            .split(' ')
            .slice(0, 2)
            .map((n: string) => n[0])
            .join('')
            .toUpperCase()
        : 'A';

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
            {/* ── Sidebar ── */}
            <AnimatePresence initial={false}>
                {isSidebarOpen && (
                    <motion.aside
                        key="sidebar"
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 240, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="flex-shrink-0 h-full bg-slate-900 text-white flex flex-col overflow-hidden z-20"
                    >
                        {/* Logo */}
                        <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                <WashingMachine className="w-4 h-4 text-white" />
                            </div>
                            <div className="min-w-0">
                                <p className="font-bold text-sm text-white truncate">Maulana Laundry</p>
                                <p className="text-[10px] text-slate-400 truncate">Admin Panel</p>
                            </div>
                        </div>

                        {/* Navigation */}
                        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
                            <p className="text-[10px] uppercase tracking-widest text-slate-500 px-2 mb-2 font-medium">
                                Menu Utama
                            </p>
                            {menuItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeTabId === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => handleMenuClick(item)}
                                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${isActive
                                            ? 'bg-blue-600 text-white shadow-md shadow-blue-900/40'
                                            : 'text-slate-400 hover:text-white hover:bg-slate-800'
                                            }`}
                                    >
                                        <Icon className="w-4 h-4 flex-shrink-0" />
                                        <span className="truncate">{item.label}</span>
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeIndicator"
                                                className="ml-auto w-1.5 h-1.5 bg-white rounded-full"
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </nav>

                        {/* Bottom: View Website */}
                        <div className="px-3 pb-4 border-t border-slate-800 pt-3">
                            <Link
                                to="/"
                                target="_blank"
                                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                            >
                                <ExternalLink className="w-4 h-4 flex-shrink-0" />
                                <span>Lihat Website</span>
                            </Link>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* ── Main area ── */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="flex-shrink-0 h-14 bg-white border-b border-slate-200 flex items-center gap-2 px-3 z-10">
                    {/* Sidebar toggle */}
                    <button
                        onClick={() => setSidebarOpen(!isSidebarOpen)}
                        className="p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors flex-shrink-0"
                        title="Toggle Sidebar"
                    >
                        {isSidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                    </button>

                    {/* Tab Bar */}
                    <div
                        ref={tabBarRef}
                        className="flex-1 flex items-center gap-1 overflow-x-auto scrollbar-hide min-w-0"
                    >
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all group ${activeTabId === tab.id
                                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                                    }`}
                            >
                                <span className="max-w-[120px] truncate">{tab.title}</span>
                                {tab.id !== 'dashboard' && (
                                    <span
                                        role="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeTab(tab.id);
                                        }}
                                        className={`ml-0.5 rounded-sm p-0.5 ${activeTabId === tab.id
                                            ? 'hover:bg-blue-200 text-blue-500'
                                            : 'hover:bg-slate-200 text-slate-400 opacity-0 group-hover:opacity-100'
                                            } transition-all`}
                                    >
                                        <X className="w-3 h-3" />
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Right: notification + Profile */}
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                        <button className="p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors relative">
                            <Bell className="w-4 h-4" />
                            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
                        </button>
                        <Separator orientation="vertical" className="h-6" />

                        {/* Profile dropdown */}
                        <div ref={profileRef} className="relative">
                            <button
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-slate-100 transition-colors"
                            >
                                <Avatar className="w-7 h-7">
                                    <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                                </Avatar>
                                <span className="text-xs font-medium text-slate-700 max-w-[80px] truncate hidden sm:block">
                                    {user?.name}
                                </span>
                                <ChevronRight
                                    className={`w-3.5 h-3.5 text-slate-400 transition-transform ${profileOpen ? 'rotate-90' : ''}`}
                                />
                            </button>

                            <AnimatePresence>
                                {profileOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -6, scale: 0.97 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -6, scale: 0.97 }}
                                        transition={{ duration: 0.15 }}
                                        className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl border border-slate-200 shadow-xl py-1.5 z-50"
                                    >
                                        <div className="px-3 py-2 border-b border-slate-100">
                                            <p className="text-xs font-semibold text-slate-800 truncate">{user?.name}</p>
                                            <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                                        </div>
                                        <button
                                            onClick={handleProfileTab}
                                            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                                        >
                                            <User className="w-3.5 h-3.5 text-slate-400" />
                                            Profil Saya
                                        </button>
                                        <div className="my-1 border-t border-slate-100" />
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                        >
                                            <LogOut className="w-3.5 h-3.5" />
                                            Keluar
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 overflow-auto">
                    {activeTab && (
                        <TabContent component={activeTab.component} title={activeTab.title} />
                    )}
                </main>
            </div>
        </div>
    );
};
