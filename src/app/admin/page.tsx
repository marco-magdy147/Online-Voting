'use client';

import { useQuery } from '@tanstack/react-query';
import API from '@/lib/api';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Shield, Users, Vote, TrendingUp } from 'lucide-react';

const COLORS = ['#d97706', '#059669', '#2563eb', '#7c3aed', '#db2777'];

export default function AdminDashboard() {
    const { data: results, isLoading: resultsLoading } = useQuery({
        queryKey: ['results'],
        queryFn: async () => {
            const res = await API.get('/admin/results');
            return res.data;
        },
    });

    const { data: votes, isLoading: votesLoading } = useQuery({
        queryKey: ['votes'],
        queryFn: async () => {
            const res = await API.get('/admin/votes');
            return res.data;
        },
    });

    if (resultsLoading || votesLoading) return (
        <div className="flex justify-center items-center h-64">
            <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    const totalVotes = results?.reduce((acc: number, curr: any) => acc + curr.vote_count, 0) || 0;

    return (
        <div className="space-y-8 pb-10">
            <header className="flex items-center gap-4">
                <div className="p-3 bg-amber-500/10 rounded-2xl">
                    <Shield className="w-8 h-8 text-amber-500" />
                </div>
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight">Admin Console</h1>
                    <p className="text-slate-400">Monitoring real-time election data and results.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                    <div className="flex justify-between items-start mb-4">
                        <Vote className="w-6 h-6 text-amber-500" />
                        <TrendingUp className="w-4 h-4 text-green-500" />
                    </div>
                    <p className="text-slate-400 text-sm font-medium">Total Votes Cast</p>
                    <p className="text-3xl font-black mt-1">{totalVotes}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                    <div className="flex justify-between items-start mb-4">
                        <Users className="w-6 h-6 text-blue-500" />
                    </div>
                    <p className="text-slate-400 text-sm font-medium">Unique Candidates</p>
                    <p className="text-3xl font-black mt-1">{results?.length || 0}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                    <div className="flex justify-between items-start mb-4">
                        <TrendingUp className="w-6 h-6 text-green-500" />
                    </div>
                    <p className="text-slate-400 text-sm font-medium">Turnout Status</p>
                    <p className="text-3xl font-black mt-1">Live</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl">
                    <h3 className="text-xl font-bold mb-8">Votes by Candidate</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={results}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis 
                                    dataKey="name" 
                                    stroke="#94a3b8" 
                                    fontSize={12} 
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis 
                                    stroke="#94a3b8" 
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Tooltip 
                                    cursor={{fill: '#1e293b'}}
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px' }}
                                />
                                <Bar dataKey="vote_count" radius={[6, 6, 0, 0]}>
                                    {results?.map((entry: any, index: number) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl">
                    <h3 className="text-xl font-bold mb-8">Recent Votes</h3>
                    <div className="space-y-4 max-h-[320px] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-slate-800">
                        {votes?.length > 0 ? votes.map((vote: any) => (
                            <div key={vote.id} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                                <div>
                                    <p className="font-bold">{vote.voter_name}</p>
                                    <p className="text-xs text-slate-500">Voted for <span className="text-amber-500 font-medium">{vote.candidate_name}</span></p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-slate-500 font-medium">{new Date(vote.timestamp).toLocaleTimeString()}</p>
                                    <p className="text-[10px] text-slate-600 uppercase tracking-tighter">Verified</p>
                                </div>
                            </div>
                        )) : (
                            <p className="text-slate-500 italic text-center py-10">No votes recorded yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
