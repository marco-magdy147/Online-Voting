'use client';

import { useQuery } from '@tanstack/react-query';
import API from '@/lib/api';
import { useAuthStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { User, MapPin, Calendar, CheckCircle2, XCircle, ArrowRight, Shield } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
    const { user } = useAuthStore();
    
    const { data: profile, isLoading } = useQuery({
        queryKey: ['user-me'],
        queryFn: async () => {
            const res = await API.get('/users/me');
            return res.data;
        },
        enabled: !!user,
    });

    if (isLoading) return (
        <div className="flex justify-center items-center h-64">
            <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Welcome, {profile?.full_name}</h1>
                    <p className="text-slate-400">Voter ID: {profile?.voter_id}</p>
                </div>
                {profile?.is_admin && (
                    <Link href="/admin" className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-500 border border-amber-500/50 rounded-lg hover:bg-amber-500 hover:text-white transition-all">
                        <Shield className="w-4 h-4" /> Admin Console
                    </Link>
                )}
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start gap-4">
                        <MapPin className="w-6 h-6 text-amber-500 shrink-0" />
                        <div>
                            <p className="text-xs text-slate-500 uppercase font-bold mb-1">State</p>
                            <p className="text-lg font-semibold">{profile?.state_name}</p>
                        </div>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start gap-4">
                        <Calendar className="w-6 h-6 text-amber-500 shrink-0" />
                        <div>
                            <p className="text-xs text-slate-500 uppercase font-bold mb-1">Age</p>
                            <p className="text-lg font-semibold">{profile?.age} Years</p>
                        </div>
                    </div>
                </div>

                <div className={`p-6 rounded-2xl border flex flex-col items-center justify-center text-center ${
                    profile?.has_voted 
                    ? 'bg-green-500/10 border-green-500/50 text-green-500' 
                    : 'bg-amber-500/10 border-amber-500/50 text-amber-500'
                }`}>
                    {profile?.has_voted ? (
                        <>
                            <CheckCircle2 className="w-12 h-12 mb-4" />
                            <h3 className="text-xl font-bold">Voted Successfully</h3>
                            <p className="text-sm opacity-80 mt-1">Thank you for participating!</p>
                        </>
                    ) : (
                        <>
                            <XCircle className="w-12 h-12 mb-4" />
                            <h3 className="text-xl font-bold">Not Voted Yet</h3>
                            <p className="text-sm opacity-80 mt-1">Make your voice heard.</p>
                            <Link href="/candidates" className="mt-4 px-6 py-2 bg-amber-600 text-white rounded-lg font-bold hover:bg-amber-700 transition-all flex items-center gap-2">
                                Go to Voting <ArrowRight className="w-4 h-4" />
                            </Link>
                        </>
                    )}
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4">Account Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
                    <div>
                        <p className="text-sm text-slate-500 mb-1">Full Legal Name</p>
                        <p className="font-medium">{profile?.full_name}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 mb-1">Gender</p>
                        <p className="font-medium">{profile?.gender}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 mb-1">Voting Eligibility</p>
                        <p className="text-green-500 font-medium">Eligible (Age 18+)</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 mb-1">Vote Recorded At</p>
                        <p className="font-medium">{profile?.vote_time ? new Date(profile.vote_time).toLocaleString() : 'N/A'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
