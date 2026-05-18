'use client';

import Link from 'next/link';
import { useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { LogOut, LayoutDashboard, Users, ShieldCheck, Vote } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuthStore();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    if (!user) return (
        <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                    ELECTION SYSTEM
                </Link>
                <div className="flex gap-4">
                    <Link href="/login" className="text-sm font-medium hover:text-amber-500 transition-colors">Login</Link>
                    <Link href="/register" className="text-sm font-medium hover:text-amber-500 transition-colors">Register</Link>
                </div>
            </div>
        </nav>
    );

    return (
        <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/dashboard" className="text-xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent flex items-center gap-2">
                        <Vote className="w-6 h-6 text-amber-500" />
                        ELECTION 2026
                    </Link>
                    
                    <div className="hidden md:flex gap-6 items-center">
                        <Link href="/dashboard" className="text-sm font-medium flex items-center gap-2 hover:text-amber-500 transition-colors">
                            <LayoutDashboard className="w-4 h-4" /> Dashboard
                        </Link>
                        <Link href="/candidates" className="text-sm font-medium flex items-center gap-2 hover:text-amber-500 transition-colors">
                            <Users className="w-4 h-4" /> Candidates
                        </Link>
                        {user.is_admin && (
                            <Link href="/admin" className="text-sm font-medium flex items-center gap-2 text-amber-500 hover:text-amber-400 transition-colors">
                                <ShieldCheck className="w-4 h-4" /> Admin
                            </Link>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden sm:block text-right">
                        <p className="text-xs text-slate-400">Signed in as</p>
                        <p className="text-sm font-bold">{user.full_name}</p>
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="p-2 rounded-full hover:bg-red-500/10 text-slate-400 hover:text-red-500 transition-all"
                        title="Logout"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </nav>
    );
}
