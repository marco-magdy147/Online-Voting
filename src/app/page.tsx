'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Vote, Shield, CheckCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <Vote className="w-24 h-24 text-amber-500 mx-auto mb-6" />
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4">
          VOICE OF THE <span className="text-amber-500">NATION</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
          Participate in the democratic process with our secure, transparent, and immutable election system.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center gap-4"
      >
        <Link href="/login" className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg transition-all transform hover:scale-105">
          Start Voting Now
        </Link>
        <Link href="/register" className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg transition-all">
          Create Account
        </Link>
      </motion.div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        {[
          { icon: Shield, title: "Secure", desc: "Military-grade encryption for every vote" },
          { icon: CheckCircle, title: "Transparent", desc: "Real-time auditing and verification" },
          { icon: Vote, title: "One Vote", desc: "Strict one-person-one-vote enforcement" }
        ].map((feat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + (i * 0.1) }}
            className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-500/50 transition-colors"
          >
            <feat.icon className="w-10 h-10 text-amber-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">{feat.title}</h3>
            <p className="text-slate-400 text-sm">{feat.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
