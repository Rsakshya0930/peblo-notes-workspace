import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        try {
            if (isLogin) {
                const response = await api.post('/auth/login', {
                    email: formData.email,
                    password: formData.password
                });
                localStorage.setItem('token', response.data.access_token);
                localStorage.setItem('user', JSON.stringify(response.data.user)); // Save user details!
                navigate('/workspace');
            } else {
                await api.post('/auth/signup', formData);
                const loginResponse = await api.post('/auth/login', {
                    email: formData.email,
                    password: formData.password
                });
                localStorage.setItem('token', loginResponse.data.access_token);
                localStorage.setItem('user', JSON.stringify(loginResponse.data.user)); // Save user details!
                navigate('/workspace');
            }
        } catch (err) {
            setError(err.response?.data?.detail || "Authentication failed. Please try again.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0E1117] text-gray-200 font-sans selection:bg-blue-500/30">
            <div className="max-w-md w-full bg-[#161B22] p-8 rounded-2xl shadow-2xl border border-gray-800">
                <div className="flex justify-center mb-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg flex items-center justify-center">
                        <span className="font-bold text-white text-xl">P</span>
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-center mb-8 text-gray-100 tracking-wide">
                    {isLogin ? 'Welcome back to Peblo' : 'Create your workspace'}
                </h2>
                
                {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg mb-6 text-sm text-center">{error}</div>}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {!isLogin && (
                        <input 
                            type="text" 
                            placeholder="Full Name" 
                            required 
                            className="p-3 bg-[#0D1117] border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-200 placeholder-gray-500 transition-all"
                            onChange={e => setFormData({...formData, name: e.target.value})}
                        />
                    )}
                    <input 
                        type="email" 
                        placeholder="Email Address" 
                        required 
                        className="p-3 bg-[#0D1117] border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-200 placeholder-gray-500 transition-all"
                        onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        required 
                        className="p-3 bg-[#0D1117] border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-200 placeholder-gray-500 transition-all"
                        onChange={e => setFormData({...formData, password: e.target.value})}
                    />
                    <button type="submit" className="mt-2 bg-blue-600 text-white font-medium p-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20">
                        {isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>

                <p className="text-center mt-8 text-gray-500 text-sm">
                    {isLogin ? "New to Peblo? " : "Already have an account? "}
                    <button 
                        onClick={() => setIsLogin(!isLogin)} 
                        className="text-blue-400 font-medium hover:text-blue-300 transition-colors"
                    >
                        {isLogin ? 'Create an account' : 'Sign in instead'}
                    </button>
                </p>
            </div>
        </div>
    );
}