'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery } from '@tanstack/react-query';
import API from '@/lib/api';
import { motion } from 'framer-motion';
import { UserPlus, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        full_name: '',
        voter_id: '',
        age: '',
        gender: 'Male',
        state_id: '',
        password: ''
    });
    const [error, setError] = useState('');
    const router = useRouter();

    // In a real app, states might come from a separate endpoint
    // For this demo, we'll assume state 1, 2, 3 as seeded in backend
    const states = [
        { id: 1, name: 'Gaza' },
        { id: 2, name: 'West Bank' },
        { id: 3, name: 'Jerusalem' }
    ];

    const mutation = useMutation({
        mutationFn: async () => {
            const res = await API.post('/auth/register', {
                ...formData,
                age: parseInt(formData.age),
                state_id: parseInt(formData.state_id)
            });
            return res.data;
        },
        onSuccess: () => {
            router.push('/login');
        },
        onError: (err: any) => {
            setError(err.response?.data?.message || 'Registration failed');
        }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        mutation.mutate();
    };

    return (
        <div className="max-w-xl mx-auto mt-10">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-2xl"
            >
                <div className="flex items-center gap-4 mb-8 justify-center">
                    <UserPlus className="w-8 h-8 text-amber-500" />
                    <h2 className="text-3xl font-bold">Voter Registration</h2>
                </div>
                
                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                        <input 
                            type="text" 
                            value={formData.full_name}
                            onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:border-amber-500 transition-colors"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Voter ID</label>
                        <input 
                            type="text" 
                            value={formData.voter_id}
                            onChange={(e) => setFormData({...formData, voter_id: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:border-amber-500 transition-colors"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Password</label>
                        <input 
                            type="password" 
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:border-amber-500 transition-colors"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Age</label>
                        <input 
                            type="number" 
                            value={formData.age}
                            onChange={(e) => setFormData({...formData, age: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:border-amber-500 transition-colors"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Gender</label>
                        <select 
                            value={formData.gender}
                            onChange={(e) => setFormData({...formData, gender: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:border-amber-500 transition-colors"
                        >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-400 mb-2">State</label>
                        <select 
                            value={formData.state_id}
                            onChange={(e) => setFormData({...formData, state_id: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:border-amber-500 transition-colors"
                            required
                        >
                            <option value="">Select State</option>
                            {states.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>

                    <button 
                        type="submit"
                        disabled={mutation.isPending}
                        className="md:col-span-2 w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 mt-4"
                    >
                        {mutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
                    </button>
                </form>

                <p className="mt-8 text-center text-slate-400 text-sm">
                    Already have an account? <Link href="/login" className="text-amber-500 hover:underline">Sign In</Link>
                </p>
            </motion.div>
        </div>
    );
}
