import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Sparkles, Zap, Shield, ArrowRight } from 'lucide-react';

export default function Landing() {
    // If the user is already logged in, skip the intro and go straight to their notes
    if (localStorage.getItem('token')) {
        return <Navigate to="/workspace" />;
    }

    return (
        <div className="min-h-screen bg-[#0E1117] text-gray-200 font-sans selection:bg-blue-500/30 flex flex-col">
            
            {/* Navbar */}
            <nav className="flex justify-between items-center p-6 max-w-6xl w-full mx-auto">
                <div className="font-bold text-xl tracking-wide text-gray-100 flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                    Peblo
                </div>
                <Link to="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                    Sign In
                </Link>
            </nav>

            {/* Hero Section */}
            <main className="flex-grow flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto mt-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
                    <Sparkles size={14} /> Meet your new AI buddy
                </div>
                
                <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500 mb-6 tracking-tight">
                    Your mind, <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">amplified.</span>
                </h1>
                
                <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
                    Peblo is a collaborative, AI-powered workspace. Write naturally, organize effortlessly, and let AI summarize your thoughts into actionable insights instantly.
                </p>
                
                <Link 
                    to="/login" 
                    className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 shadow-lg shadow-blue-900/20"
                >
                    Get Started for Free
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </main>

            {/* Why Us Section */}
            <section className="bg-[#161B22] border-t border-gray-800 py-20 mt-20">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-16 text-gray-100">Why choose Peblo?</h2>
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-[#0D1117] p-8 rounded-2xl border border-gray-800 hover:border-gray-700 transition-colors">
                            <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center mb-6">
                                <Sparkles className="text-indigo-400" size={24} />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-200">AI-Powered Summaries</h3>
                            <p className="text-gray-400 leading-relaxed">Instantly extract action items and summaries from your longest notes with the click of a button.</p>
                        </div>
                        
                        <div className="bg-[#0D1117] p-8 rounded-2xl border border-gray-800 hover:border-gray-700 transition-colors">
                            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                                <Zap className="text-blue-400" size={24} />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-200">Lightning Fast</h3>
                            <p className="text-gray-400 leading-relaxed">Built on a modern stack, your workspace feels instantaneous, allowing your ideas to flow without friction.</p>
                        </div>
                        
                        <div className="bg-[#0D1117] p-8 rounded-2xl border border-gray-800 hover:border-gray-700 transition-colors">
                            <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mb-6">
                                <Shield className="text-green-400" size={24} />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-200">Secure & Private</h3>
                            <p className="text-gray-400 leading-relaxed">Your notes belong to you. We use enterprise-grade JWT authentication to keep your data locked down tight.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}