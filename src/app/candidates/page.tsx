'use client';

import { useQuery } from '@tanstack/react-query';
import API from '@/lib/api';
import { motion } from 'framer-motion';
import { User, Flag, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CandidatesPage() {
    const { data: candidates, isLoading } = useQuery({
        queryKey: ['candidates'],
        queryFn: async () => {
            const res = await API.get('/candidates');
            return res.data;
        },
    });

    if (isLoading) return (
        <div className="flex justify-center items-center h-64">
            <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="space-y-10">
            <div className="text-center">
                <h1 className="text-4xl font-bold mb-4">Official Candidates</h1>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Review the candidates and their political programs carefully before casting your immutable vote.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {candidates?.map((candidate: any, i: number) => (
                    <motion.div 
                        key={candidate.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-amber-500/50 transition-all group"
                    >
                        <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                            <User className="w-16 h-16 text-slate-700" />
                        </div>
                        <div className="p-6">
                            <div className="flex items-center gap-2 text-amber-500 text-xs font-bold uppercase tracking-wider mb-2">
                                <Flag className="w-3 h-3" /> {candidate.party}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{candidate.name}</h3>
                            <p className="text-slate-400 text-sm line-clamp-2 mb-6">
                                {candidate.description || "No description provided."}
                            </p>
                            <Link 
                                href={`/candidates/${candidate.id}`}
                                className="w-full flex items-center justify-between py-3 px-4 bg-slate-800 hover:bg-amber-600 text-white rounded-xl transition-all group-hover:bg-amber-600"
                            >
                                <span className="font-bold">View Program</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
