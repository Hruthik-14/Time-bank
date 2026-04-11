import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchWithAuth } from '../api';
import { Store, Plus, Send, Search, Sparkles, Filter } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

// Asset Imports
import teachingImg from '../assets/teaching.png';
import gardeningImg from '../assets/gardening.png';
import techImg from '../assets/tech.png';
import homeImg from '../assets/home.png';
import heroImg from '../assets/hero.png';

const CATEGORY_IMAGES = {
    teaching: teachingImg,
    gardening: gardeningImg,
    tech: techImg,
    home: homeImg,
    default: heroImg
};

const getPostImage = (post) => {
    const text = (post.title + ' ' + post.description).toLowerCase();
    if (text.includes('teach') || text.includes('learn') || text.includes('tutor') || text.includes('study')) return CATEGORY_IMAGES.teaching;
    if (text.includes('garden') || text.includes('plant') || text.includes('yard') || text.includes('outdoor')) return CATEGORY_IMAGES.gardening;
    if (text.includes('code') || text.includes('tech') || text.includes('computer') || text.includes('software') || text.includes('fix')) return CATEGORY_IMAGES.tech;
    if (text.includes('clean') || text.includes('house') || text.includes('home') || text.includes('organize')) return CATEGORY_IMAGES.home;
    return CATEGORY_IMAGES.default;
};

export default function Marketplace() {
    const { user } = useAuth();
    const [posts, setPosts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [newPost, setNewPost] = useState({ title: '', description: '', type: 'request', hours: 1 });
    const [error, setError] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState(searchParams.get('q') || '');

    useEffect(() => {
        const q = searchParams.get('q') || '';
        setSearch(q);
    }, [searchParams]);

    const loadPosts = () => fetchWithAuth('/posts').then(setPosts);
    useEffect(() => { loadPosts(); }, []);

    const filtered = posts.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
    );

    const handleCreatePost = async (e) => {
        e.preventDefault();
        try {
            await fetchWithAuth('/posts', { method: 'POST', body: JSON.stringify(newPost) });
            setShowForm(false);
            setNewPost({ title: '', description: '', type: 'request', hours: 1 });
            loadPosts();
        } catch (err) { setError(err.message); }
    };

    const handleTransaction = async (post) => {
        setError('');
        try {
            await fetchWithAuth('/transactions', {
                method: 'POST',
                body: JSON.stringify({ receiver_id: post.owner_id, hours: post.hours, description: `Fulfilled: ${post.title}` })
            });
            alert('Transaction Successful!');
            window.location.reload();
        } catch (err) { setError(err.message); }
    };

    const handleSearchChange = (val) => {
        setSearch(val);
        if (val) setSearchParams({ q: val });
        else setSearchParams({});
    };

    return (
        <div className="max-w-7xl mx-auto px-6 pb-20">
            {/* Hero & Search */}
            <div className="relative rounded-[2.5rem] overflow-hidden mb-12 shadow-2xl border border-slate-200">
                <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-10 blur-sm scale-110" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#8B5E3C]/10 via-transparent to-transparent" />
                
                <div className="relative z-10 p-12 md:p-20 text-center">
                    <div className="flex items-center justify-center gap-2 mb-6">
                        <Sparkles size={20} className="text-[#8B5E3C]" />
                        <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#8B5E3C]/80">Community Service Exchange</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8 tracking-tighter">
                        Find Help, <span className="text-[#8B5E3C] italic">Give Time.</span>
                    </h1>
                    
                    <div className="max-w-3xl mx-auto relative group">
                        <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#8B5E3C] transition-colors" />
                        <input
                            id="marketplace-search"
                            type="text"
                            value={search}
                            onChange={e => handleSearchChange(e.target.value)}
                            placeholder="What do you need help with today?"
                            className="w-full rounded-[2rem] pl-16 pr-20 py-6 bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 shadow-xl focus:outline-none focus:border-[#8B5E3C]/50 focus:bg-white transition-all text-lg"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                             {search && (
                                <button onClick={() => handleSearchChange('')} className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                                    <Plus className="rotate-45" size={20} />
                                </button>
                             )}
                             <button className="bg-[#8B5E3C] text-white p-3 rounded-full hover:bg-[#724D31] transition-colors shadow-lg">
                                <ArrowRight size={20} />
                             </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Actions Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
                <div className="flex items-center gap-6">
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <Store size={24} className="text-[#8B5E3C]" /> Marketplace
                    </h2>
                    <div className="h-4 w-px bg-slate-200 hidden md:block" />
                    <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                        <Filter size={14} />
                        <span>Showing {filtered.length} listings</span>
                    </div>
                </div>
                
                <button 
                    onClick={() => setShowForm(!showForm)}
                    className={`px-8 py-3.5 rounded-2xl flex items-center gap-2 text-sm font-bold transition-all shadow-xl ${
                        showForm ? 'bg-slate-100 text-[#8B5E3C]' : 'bg-[#1E293B] text-white hover:bg-slate-800'
                    }`}
                >
                    {showForm ? 'Cancel Listing' : <><Plus size={18} /> Create Listing</>}
                </button>
            </div>

            {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl mb-8 text-sm">{error}</div>}

            {/* New Post Form */}
            {showForm && (
                <div className="glassmorphism mb-12 border-[#8B5E3C]/20 shadow-[#8B5E3C]/5 animate-slide-up">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Create a New Listing</h2>
                        <p className="text-slate-500">Specify what you're looking for or offering to the community.</p>
                    </div>
                    <form onSubmit={handleCreatePost} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Listing Type</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['request', 'offer'].map(t => (
                                        <button 
                                            key={t}
                                            type="button"
                                            onClick={() => setNewPost({...newPost, type: t})}
                                            className={`py-4 rounded-2xl border text-sm font-bold transition-all ${
                                                newPost.type === t 
                                                ? 'bg-[#90BE6D]/10 border-[#90BE6D] text-[#90BE6D]' 
                                                : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'
                                            }`}
                                        >
                                            {t === 'request' ? 'Help Needed' : 'Service Offered'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Time Compensation (Hours)</label>
                                <div className="relative">
                                    <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input type="number" min="1" required
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-6 py-4 text-slate-900 focus:outline-none focus:border-[#8B5E3C]/50"
                                        value={newPost.hours} onChange={e => setNewPost({ ...newPost, hours: parseInt(e.target.value) })} />
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Listing Title</label>
                            <input type="text" required placeholder="e.g., Mathematics Tutoring for 10th Grade"
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-[#8B5E3C]/50"
                                value={newPost.title} onChange={e => setNewPost({ ...newPost, title: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Detailed Description</label>
                            <textarea required rows="4" placeholder="Describe the service or help in detail..."
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-[#8B5E3C]/50"
                                value={newPost.description} onChange={e => setNewPost({ ...newPost, description: e.target.value })} />
                        </div>
                        <button type="submit"
                            className="bg-[#8B5E3C] text-white font-bold px-10 py-4 rounded-2xl hover:bg-[#724D31] transition-all shadow-xl shadow-[#8B5E3C]/10"
                        >
                            Publish Listing
                        </button>
                    </form>
                </div>
            )}

            {/* Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map(post => (
                    <div key={post.id}
                        className="glassmorphism !p-0 border-slate-100 group hover:-translate-y-2 transition-all duration-500"
                    >
                        <div className="h-48 relative overflow-hidden">
                            <img 
                                src={getPostImage(post)} 
                                alt={post.title} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                            />
                            <div className="absolute inset-0 img-card-overlay" />
                            <div className="absolute top-4 left-4">
                                <span className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest backdrop-blur-md shadow-lg border ${
                                    post.type === 'request' 
                                    ? 'bg-red-500/10 text-red-700 border-red-200' 
                                    : 'bg-[#90BE6D]/20 text-[#2D5A27] border-[#90BE6D]/30'
                                }`}>
                                    {post.type === 'request' ? 'Requesting Help' : 'Offering Help'}
                                </span>
                            </div>
                            <div className="absolute bottom-4 left-6">
                                <div className="flex items-center gap-2">
                                     <div className="w-8 h-8 rounded-full bg-white/80 border border-slate-200 backdrop-blur-md" />
                                     <p className="text-xs font-bold text-slate-700">User #{post.owner_id}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="p-8">
                            <h3 className="text-xl font-bold mb-3 text-slate-900 line-clamp-1 group-hover:text-[#8B5E3C] transition-colors">{post.title}</h3>
                            <p className="text-slate-500 text-sm mb-8 line-clamp-2 leading-relaxed h-10">{post.description}</p>
                            
                            <div className="flex justify-between items-center pt-6 border-t border-slate-100">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Exchange Value</p>
                                    <p className="text-2xl font-bold text-[#8B5E3C] tracking-tighter">{post.hours}.0 <span className="text-xs font-medium text-slate-400">hours</span></p>
                                </div>
                                {post.owner_id !== user.id && (
                                    <button onClick={() => handleTransaction(post)}
                                        className="h-12 w-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#8B5E3C] hover:bg-[#8B5E3C] hover:text-white transition-all shadow-lg active:scale-95 group/btn"
                                    >
                                        <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-32">
                    <div className="w-20 h-20 bg-white/[0.02] rounded-full flex items-center justify-center mx-auto mb-6 border border-white/5">
                        <Store size={32} className="text-gray-700" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">No listings found</h3>
                    <p className="text-gray-600">Try adjusting your search filters or create a new post.</p>
                </div>
            )}
        </div>
    );
}

// Helper Arrow component for the search button
function ArrowRight({ size, className }) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width={size} 
            height={size} 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={className}
        >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    )
}
