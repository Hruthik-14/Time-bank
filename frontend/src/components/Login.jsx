import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import loginBg from '../assets/login_bg.png';

export default function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [skills, setSkills] = useState('');
    const [error, setError] = useState('');
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (isLogin) {
                await login(username, password);
            } else {
                await register(username, password, skills);
            }
            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen flex bg-white overflow-hidden">
            {/* Left Side: Image & Branding */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                <img 
                    src={loginBg} 
                    alt="Community" 
                    className="absolute inset-0 w-full h-full object-cover opacity-20 scale-105 hover:scale-100 transition-transform duration-10000 ease-linear"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent opacity-90" />
                <div className="relative z-10 flex flex-col justify-center px-20">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-2xl backdrop-blur-md bg-white border border-slate-200">
                        <Clock size={32} className="text-[#8B5E3C]" />
                    </div>
                    <h1 className="text-6xl font-bold text-slate-900 mb-6 leading-tight tracking-tighter">
                        Your Time,<br /><span className="text-[#8B5E3C]">Our Community.</span>
                    </h1>
                    <p className="text-xl text-slate-500 max-w-md leading-relaxed font-medium">
                        Join the world's most transparent time-banking ledger. Exchange skills, build trust, and empower your neighbors.
                    </p>
                    <div className="mt-12 flex items-center gap-6">
                        <div className="flex -space-x-3">
                            {[1,2,3,4].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100" />
                            ))}
                        </div>
                        <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">Joined by 2,000+ members this month</p>
                    </div>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
                <div className="absolute top-0 right-0 w-full h-full lg:hidden opacity-20">
                     <img src={loginBg} alt="" className="w-full h-full object-cover" />
                </div>
                
                <div className="w-full max-w-md relative z-10 fade-in">
                    <div className="flex flex-col mb-10 lg:hidden items-center">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-[#8B5E3C]/10 border border-[#8B5E3C]/20">
                            <Clock size={24} className="text-[#8B5E3C]" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">Time Bank</h2>
                    </div>

                    <div className="mb-10 text-center lg:text-left">
                        <h2 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">
                            {isLogin ? 'Welcome Back' : 'Create Account'}
                        </h2>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">
                            {isLogin ? 'Sign in to access your dashboard' : 'Start your journey today'}
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl mb-8 text-sm animate-pulse">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 ml-1">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 placeholder-slate-300 focus:outline-none focus:border-[#8B5E3C]/50 focus:bg-white transition-all shadow-inner"
                                placeholder="Enter your username"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 ml-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 placeholder-slate-300 focus:outline-none focus:border-[#8B5E3C]/50 focus:bg-white transition-all shadow-inner"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        {!isLogin && (
                            <div className="slide-up">
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 ml-1">
                                    Skills <span className="text-slate-300 font-normal">(comma separated)</span>
                                </label>
                                <input
                                    type="text"
                                    value={skills}
                                    onChange={(e) => setSkills(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 placeholder-slate-300 focus:outline-none focus:border-[#8B5E3C]/50 focus:bg-white transition-all shadow-inner"
                                    placeholder="e.g. Design, Coding, Cooking"
                                />
                            </div>
                        )}
                        <button
                            type="submit"
                            className="w-full bg-[#8B5E3C] hover:bg-[#724D31] text-white font-bold py-4 rounded-2xl transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-xl shadow-[#8B5E3C]/10 flex items-center justify-center gap-2 group mt-4 tracking-widest uppercase text-xs"
                        >
                            {isLogin ? 'Sign In' : 'Sign Up'}
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-10 text-center">
                        <button
                            onClick={() => { setIsLogin(!isLogin); setError(''); }}
                            className="text-sm text-slate-400 hover:text-slate-900 transition-colors flex items-center justify-center gap-2 mx-auto"
                        >
                            {isLogin ? "Don't have an account?" : "Already have an account?"}
                            <span className="text-[#8B5E3C] font-bold underline decoration-[#8B5E3C]/30 underline-offset-4">
                                {isLogin ? 'Create one' : 'Sign in'}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
