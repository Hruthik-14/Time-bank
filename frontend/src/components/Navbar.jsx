import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Clock, LogOut, LayoutDashboard, Store, Search, User as UserIcon } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [query, setQuery] = useState('');

    if (!user) return null;

    const handleLogout = () => { logout(); navigate('/login'); };

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/marketplace?q=${encodeURIComponent(query.trim())}`);
            setQuery('');
        }
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto glassmorphism !p-3 !rounded-[2rem] border-slate-200 flex items-center justify-between gap-4 shadow-xl bg-white/80">
                
                {/* Logo Section */}
                <div 
                    className="flex items-center gap-3 pl-2 cursor-pointer group"
                    onClick={() => navigate('/')}
                >
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-[#8B5E3C]/10 border border-[#8B5E3C]/20 group-hover:bg-[#8B5E3C]/20 transition-all shadow-inner">
                        <Clock size={20} className="text-[#8B5E3C]" />
                    </div>
                    <div className="hidden md:block">
                        <span className="text-lg font-bold text-slate-900 tracking-tighter">Time Bank</span>
                        <p className="text-[10px] text-[#8B5E3C]/50 font-bold uppercase tracking-widest leading-none">Community Ledger</p>
                    </div>
                </div>

                {/* Search Bar - Hidden on small screens */}
                <form onSubmit={handleSearch} className="flex-1 max-w-md relative hidden sm:block group">
                    <Search 
                        size={16} 
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#8B5E3C] transition-colors" 
                    />
                    <input
                        id="navbar-search"
                        type="text"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder="Quick search services..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#8B5E3C]/30 focus:bg-white transition-all shadow-inner"
                    />
                </form>

                {/* Navigation Links */}
                <div className="flex items-center gap-2">
                    <Link to="/" 
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all ${
                            isActive('/') ? 'bg-[#8B5E3C] text-white shadow-lg' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                        }`}>
                        <LayoutDashboard size={16} />
                        <span className="hidden lg:block">Dashboard</span>
                    </Link>
                    <Link to="/marketplace" 
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all ${
                            isActive('/marketplace') ? 'bg-[#8B5E3C] text-white shadow-lg' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                        }`}>
                        <Store size={16} />
                        <span className="hidden lg:block">Marketplace</span>
                    </Link>

                    <div className="w-px h-6 bg-slate-200 mx-2 hidden md:block" />

                    {/* User Profile / Status */}
                    <div className="flex items-center gap-3 pr-2">
                        <div className="hidden xl:flex flex-col items-end">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Balance</span>
                            <span className="text-sm font-bold text-[#8B5E3C]">{user.balance}.0 hr</span>
                        </div>
                        <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:border-[#8B5E3C]/50 transition-colors cursor-pointer">
                            <UserIcon size={18} />
                        </div>
                        <button onClick={handleLogout} className="p-2.5 rounded-2xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all">
                            <LogOut size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
