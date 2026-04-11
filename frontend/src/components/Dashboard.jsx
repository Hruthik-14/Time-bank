import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchWithAuth } from '../api';
import { Clock, ArrowUpRight, ArrowDownRight, Zap, Star, ShieldCheck } from 'lucide-react';
import heroImg from '../assets/hero.png';

export default function Dashboard() {
    const { user } = useAuth();
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        fetchWithAuth('/transactions/me').then(setTransactions);
    }, []);

    return (
        <div className="max-w-6xl mx-auto px-6 pb-20">
            {/* Hero Section */}
            <div className="relative rounded-[2.5rem] overflow-hidden mb-12 shadow-2xl border border-slate-200 group">
                <img 
                    src={heroImg} 
                    alt="Community" 
                    className="w-full h-[320px] object-cover opacity-20 group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-10 w-full">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-2 mb-4 bg-[#8B5E3C]/10 border border-[#8B5E3C]/20 w-max px-3 py-1 rounded-full">
                                <Zap size={14} className="text-[#8B5E3C]" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#8B5E3C]">Personal Dashboard</span>
                            </div>
                            <h1 className="text-5xl font-bold text-slate-900 mb-2 tracking-tighter">
                                Welcome back, <span className="text-[#8B5E3C]">{user.username}</span>
                            </h1>
                            <p className="text-slate-500 text-lg max-w-xl font-medium">
                                You've helped 12 people this month. Your community impact is growing!
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <div className="glassmorphism !p-4 flex items-center gap-3 border-slate-200">
                                <div className="w-10 h-10 rounded-xl bg-[#8B5E3C]/10 flex items-center justify-center">
                                    <Star size={20} className="text-[#8B5E3C]" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Reputation</p>
                                    <p className="text-xl font-bold text-slate-900">4.9/5</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {/* Balance Card */}
                <div className="glassmorphism col-span-1 md:col-span-2 flex items-center justify-between p-8 border-slate-200 relative group overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#8B5E3C]/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-[#8B5E3C]/10 transition-colors" />
                    <div className="flex items-center gap-8">
                        <div className="w-20 h-20 rounded-[2rem] bg-[#8B5E3C]/10 border border-[#8B5E3C]/20 flex items-center justify-center shadow-inner">
                            <Clock size={40} className="text-[#8B5E3C]" />
                        </div>
                        <div>
                            <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em] mb-1">Available Credits</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-6xl font-bold text-slate-900 tracking-tighter">{user.balance}</span>
                                <span className="text-xl text-[#8B5E3C]/60 font-medium">hours</span>
                            </div>
                        </div>
                    </div>
                    <div className="hidden sm:block">
                        <div className="h-16 w-32 flex items-end gap-1">
                            {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                                <div key={i} className="flex-1 bg-[#8B5E3C]/20 rounded-t-sm" style={{ height: `${h}%` }} />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Skills Card */}
                <div className="glassmorphism p-8 border-slate-200">
                    <div className="flex items-center gap-2 mb-6">
                        <ShieldCheck size={18} className="text-[#8B5E3C]" />
                        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">My Expertise</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {user.skills
                            ? user.skills.split(',').map((s, i) => (
                                  <span
                                      key={i}
                                      className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:border-slate-200 transition-colors"
                                  >
                                      {s.trim()}
                                  </span>
                              ))
                            : <span className="text-slate-400 text-sm">No skills added</span>}
                    </div>
                </div>
            </div>

            {/* Ledger */}
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Recent Activity</h2>
                <button className="text-[#8B5E3C] text-sm font-bold hover:underline underline-offset-4">View All Ledger</button>
            </div>
            
            <div className="glassmorphism !p-0 border-slate-100 shadow-xl bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-100">
                                <th className="p-6 font-bold text-slate-400 text-[10px] uppercase tracking-widest">Transaction Date</th>
                                <th className="p-6 font-bold text-slate-400 text-[10px] uppercase tracking-widest">Service Description</th>
                                <th className="p-6 font-bold text-slate-400 text-[10px] uppercase tracking-widest text-right">Credit Delta</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {transactions.map((t) => {
                                const isSender = t.sender_id === user.id;
                                return (
                                    <tr key={t.id} className="hover:bg-slate-50 transition-colors group">
                                        <td className="p-6 text-slate-400 text-sm font-medium">
                                            {new Date(t.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </td>
                                        <td className="p-6">
                                            <p className="text-slate-900 font-medium text-sm">{t.description}</p>
                                        </td>
                                        <td className="p-6 text-right">
                                            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-bold ${
                                                isSender ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-[#90BE6D]/10 text-[#2D5A27] border border-[#90BE6D]/20'
                                            }`}>
                                                {isSender ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
                                                {isSender ? '-' : '+'}{t.hours}.0 hr
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                {transactions.length === 0 && (
                    <div className="p-20 text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                            <Clock size={24} className="text-slate-300" />
                        </div>
                        <p className="text-slate-400 font-medium">No activity recorded yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
