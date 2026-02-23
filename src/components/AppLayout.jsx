import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Search,
    ShieldAlert,
    Network,
    BarChart3,
    Database,
    FileText,
    Settings,
    LogOut,
    Menu,
    X,
    Bell,
    User,
    Activity,
    Cpu
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const SidebarItem = ({ icon: Icon, label, to, active, collapsed }) => (
    <Link
        to={to}
        className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
            active
                ? "bg-primary text-background shadow-neon"
                : "text-gray-400 hover:bg-white/5 hover:text-primary"
        )}
    >
        <Icon size={20} className={cn("shrink-0", active ? "text-background" : "group-hover:text-primary")} />
        {!collapsed && <span className="font-medium">{label}</span>}
    </Link>
);

const AppLayout = ({ children }) => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const location = useLocation();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { icon: LayoutDashboard, label: 'Overview', to: '/' },
        { icon: Search, label: 'Profile Analyzer', to: '/analyzer' },
        { icon: Network, label: 'Network Intelligence', to: '/network' },
        { icon: BarChart3, label: 'Risk Analytics', to: '/analytics' },
        { icon: Database, label: 'Blockchain Logs', to: '/blockchain' },
        { icon: FileText, label: 'Reports', to: '/reports' },
        { icon: Settings, label: 'Settings', to: '/settings' },
    ];

    return (
        <div className="flex min-h-screen bg-background text-white">
            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{ width: sidebarCollapsed ? 80 : 260 }}
                className="fixed left-0 top-0 h-screen bg-card border-r border-border z-50 flex flex-col"
            >
                <div className="p-6 flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-neon">
                        <ShieldAlert size={20} className="text-background" />
                    </div>
                    {!sidebarCollapsed && (
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-xl font-bold tracking-tight text-white"
                        >
                            ChainGuard<span className="text-primary">AI</span>
                        </motion.span>
                    )}
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {menuItems.map((item) => (
                        <SidebarItem
                            key={item.to}
                            {...item}
                            active={location.pathname === item.to}
                            collapsed={sidebarCollapsed}
                        />
                    ))}
                </nav>

                <div className="p-4 border-t border-border">
                    <button
                        onClick={handleLogout}
                        className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-danger hover:bg-danger/10 transition-all duration-200",
                            sidebarCollapsed ? "justify-center" : ""
                        )}
                    >
                        <LogOut size={20} />
                        {!sidebarCollapsed && <span className="font-medium">Logout</span>}
                    </button>
                </div>

                <button
                    onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                    className="absolute -right-3 top-20 bg-primary text-background p-1 rounded-full shadow-neon z-50 transition-transform hover:scale-110"
                >
                    {sidebarCollapsed ? <Menu size={16} /> : <X size={16} />}
                </button>
            </motion.aside>

            {/* Main Content */}
            <main
                className={cn(
                    "flex-1 transition-all duration-300 min-h-screen flex flex-col",
                    sidebarCollapsed ? "ml-20" : "ml-[260px]"
                )}
            >
                {/* Navbar */}
                <header className="h-20 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-40 px-8 flex items-center justify-between">
                    <div className="flex-1 max-w-xl">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search investigator database / Profile ID..."
                                className="w-full bg-background/50 border border-border rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        {/* Status Indicators */}
                        <div className="hidden lg:flex items-center gap-4 text-xs font-semibold uppercase tracking-wider">
                            <div className="flex items-center gap-2 text-success">
                                <Activity size={14} />
                                <span>Blockchain Connected</span>
                            </div>
                            <div className="flex items-center gap-2 text-primary">
                                <Cpu size={14} />
                                <span>AI Active</span>
                            </div>
                        </div>

                        <div className="h-8 w-[1px] bg-border mx-2" />

                        <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full border-2 border-card"></span>
                        </button>

                        <div className="flex items-center gap-3 pl-2">
                            <div className="text-right">
                                <p className="text-sm font-bold">{user?.name || 'Investigator'}</p>
                                <p className="text-[10px] text-primary uppercase font-bold tracking-widest">{user?.role || 'Analyst'}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-bold">
                                {user?.name?.[0] || 'I'}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-8 flex-1">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <footer className="p-6 border-t border-border mt-auto text-center text-[10px] text-gray-500 uppercase tracking-[0.2em]">
                    ChainGuard AI – Blockchain-Backed Identity Threat Intelligence System | For Authorized Law Enforcement Use Only
                </footer>
            </main>
        </div>
    );
};

export default AppLayout;
