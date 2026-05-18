'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import API from '@/lib/api';
import { useAuthStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { User, Flag, BookOpen, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

export default function CandidateDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const queryClient = useQueryClient();
    const { user, updateUser } = useAuthStore();
    const [voteError, setVoteError] = useState('');

    const { data: candidate, isLoading } = useQuery({
        queryKey: ['candidate', id],
        queryFn: async () => {
            const res = await API.get(`/candidates/${id}`);
            return res.data;
        },
    });

    const voteMutation = useMutation({
        mutationFn: async () => {
            const res = await API.post('/users/vote', { candidate_id: parseInt(id as string) });
            return res.data;
        },
        onSuccess: () => {
            updateUser({ has_voted: true });
            queryClient.invalidateQueries({ queryKey: ['user-me'] });
            router.push('/dashboard');
        },
        onError: (err: any) => {
            setVoteError(err.response?.data?.message || 'Voting failed');
        }
    });

    if (isLoading) return (
        <div className="flex justify-center items-center h-64">
            <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
                <div className="h-48 bg-gradient-to-r from-slate-800 via-amber-900/20 to-slate-800 relative">
                    <div className="absolute -bottom-16 left-8 p-1 bg-slate-950 rounded-full border-4 border-slate-900">
                        <div className="w-32 h-32 bg-slate-800 rounded-full flex items-center justify-center">
                            <User className="w-16 h-16 text-slate-600" />
                        </div>
                    </div>
                </div>
                <div className="pt-20 pb-8 px-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-amber-500 text-sm font-bold uppercase tracking-widest mb-1">
                            <Flag className="w-4 h-4" /> {candidate.party}
                        </div>
                        <h1 className="text-4xl font-extrabold">{candidate.name}</h1>
                        <p className="text-slate-400 mt-2 max-w-xl">{candidate.description}</p>
                    </div>
                    
                    {!user?.has_voted ? (
                        <button 
                            onClick={() => voteMutation.mutate()}
                            disabled={voteMutation.isPending}
                            className="px-10 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-2xl shadow-lg shadow-amber-900/20 transition-all flex items-center gap-2 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
                        >
                            {voteMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
                            Cast My Vote
                        </button>
                    ) : (
                        <div className="px-6 py-4 bg-slate-800 text-slate-400 font-bold rounded-2xl border border-slate-700 flex items-center gap-2 cursor-not-allowed">
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                            Already Voted
                        </div>
                    )}
                </div>
                
                {voteError && (
                    <div className="mx-8 mb-8 p-4 bg-red-500/10 border border-red-500/50 text-red-500 rounded-xl flex items-center gap-3">
                        <AlertTriangle className="w-5 h-5" />
                        {voteError}
                    </div>
                )}
            </div>

            <div className="space-y-6">
                <div className="flex items-center gap-2 text-2xl font-bold">
                    <BookOpen className="w-6 h-6 text-amber-500" />
                    <h2>Political Program</h2>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {candidate.programs?.length > 0 ? candidate.programs.map((prog: any) => (
                        <div key={prog.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                            <h4 className="text-amber-500 font-bold uppercase text-xs tracking-widest mb-2">{prog.category}</h4>
                            <p className="text-slate-100 leading-relaxed">{prog.details}</p>
                        </div>
                    )) : (
                        <p className="text-slate-500 italic">No specific program details available for this candidate.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
