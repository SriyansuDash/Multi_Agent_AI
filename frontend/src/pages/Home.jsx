import { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { FcGoogle } from 'react-icons/fc';
import { FiCpu, FiShield, FiZap } from 'react-icons/fi';
import { auth, googleProvider } from '../../utils/firebase';
import api from '../../utils/axios';

const Home = () => {
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleLogin = async (token) => {
        try {
            const { data } = await api.post('/api/auth/login', { token });
            console.log('Backend response:', data);
        } catch (error) {
            console.error('API Error:', error);
            setErrorMsg('Login failed on server. Please try again.');
        }
    };

    const googleLogin = async () => {
        if (loading) return;
        setLoading(true);
        setErrorMsg('');
        
        try {
            const data = await signInWithPopup(auth, googleProvider);
            const token = await data.user.getIdToken();
            await handleLogin(token);
            console.log('Firebase user:', data.user);
        } catch (error) {
            if (
                error.code === 'auth/popup-closed-by-user' ||
                error.code === 'auth/cancelled-popup-request'
            ) {
                setErrorMsg('Sign-in was cancelled. Please try again.');
            } else if (error.code === 'auth/popup-blocked') {
                setErrorMsg('Popup was blocked by your browser. Please allow popups and try again.');
            } else {
                console.error('Google Sign-In Error:', error);
                setErrorMsg('Failed to sign in with Google. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex bg-[#0d0f14] text-white overflow-hidden">
            {/* Backdrop */}
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
                {/* Modal Card */}
                <div className="relative w-full max-w-[440px] bg-[#13151c] border border-white/[0.08] rounded-3xl p-8 sm:p-10 shadow-2xl overflow-hidden">
                    {/* Subtle Top Ambient Glow */}
                    <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-44 bg-indigo-500/20 rounded-full blur-3xl" />

                    <div className="relative flex flex-col gap-7">
                        {/* Brand & Heading */}
                        <div className="flex flex-col items-center text-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/25 to-purple-500/25 border border-indigo-400/25 flex items-center justify-center shadow-inner">
                                <FiCpu className="text-indigo-400 text-2xl" />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <h1 className="text-2xl font-semibold text-slate-100 tracking-tight">
                                    Welcome to WeebAI
                                </h1>
                                <p className="text-sm text-slate-400 leading-relaxed max-w-[320px]">
                                    Sign in to launch multi-agent workflows, query your knowledge base, and stream responses.
                                </p>
                            </div>
                        </div>

                        {/* Compact Highlights */}
                        <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4 flex flex-col gap-3">
                            <div className="flex items-center gap-3 text-sm text-slate-300">
                                <FiZap className="text-indigo-400 shrink-0" />
                                <span>Real-time multi-agent orchestration</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-300">
                                <FiShield className="text-emerald-400 shrink-0" />
                                <span>Encrypted sessions &amp; private history</span>
                            </div>
                        </div>

                        {/* Action */}
                        <div className="flex flex-col gap-4">
                            {errorMsg && (
                                <p className="text-xs text-rose-400 text-center bg-rose-500/10 border border-rose-500/20 rounded-lg py-2 px-3">
                                    {errorMsg}
                                </p>
                            )}

                            <button
                                type="button"
                                onClick={googleLogin}
                                disabled={loading}
                                className="w-full h-12 px-5 rounded-xl bg-white text-[#0d0f14] text-[15px] font-semibold flex items-center justify-center gap-3 hover:bg-slate-100 active:scale-[0.99] transition shadow-lg shadow-white/5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                <FcGoogle className="text-xl shrink-0" />
                                <span>{loading ? 'Signing in...' : 'Continue with Google'}</span>
                            </button>

                            <p className="text-xs text-slate-500 text-center leading-relaxed">
                                By continuing, you agree to our Terms of Service and Privacy Policy.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;