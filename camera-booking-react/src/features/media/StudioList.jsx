import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { Toast } from '../../components/ui';

const StudioList = () => {
    const [studios, setStudios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchStudios();
    }, []);

    const fetchStudios = async () => {
        try {
            const res = await api.get('/api/public/studios');
            setStudios(res.data);
        } catch (error) {
            console.error("Failed to fetch studios", error);
            setToast({ message: "Failed to load studios", type: "error" });
        } finally {
            setLoading(false);
        }
    };

    const handleBookNow = (studio) => {


        // Navigate to booking page
        navigate('/booking', { state: { studio } });
    };

    if (loading) {
        return <div className="p-8 text-center text-gray-400 animate-pulse">Loading studios...</div>;
    }

    return (
        <div className="space-y-6">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-4 py-2">
                <div>
                    <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 dark:from-indigo-400 dark:to-purple-400">
                        Available Studios
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 font-medium italic">Handpicked premium spaces for your creativity</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 p-2 md:p-4">
                {studios.map((studio, idx) => (
                    <div key={studio.id} className="group relative bg-white dark:bg-[#18181b] border border-gray-100 dark:border-white/5 rounded-[2rem] md:rounded-[3rem] overflow-hidden transition-all duration-700 hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_40px_80px_-15px_rgba(79,70,229,0.2)] hover:-translate-y-4">
                        {/* Image Section */}
                        <div className="h-64 relative overflow-hidden">
                            <img
                                src="/images/studio-hero.png"
                                alt={studio.name}
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            {/* Premium Badge */}
                            <div className="absolute top-6 right-6">
                                <div className="glass-effect px-4 py-2 rounded-full text-[10px] font-black tracking-widest text-gray-900 dark:text-white flex items-center gap-2 shadow-2xl">
                                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                                    PREMIUM SPACE
                                </div>
                            </div>
                        </div>

                        {/* Content Section */}
                        <div className="p-6 md:p-10 relative">
                            {/* Floating Icon Container */}
                            <div className="absolute -top-12 left-10 w-20 h-20 rounded-3xl bg-white dark:bg-[#202024] shadow-2xl border border-gray-100 dark:border-white/10 flex items-center justify-center text-4xl transform group-hover:-rotate-6 transition-transform">
                                📸
                            </div>

                            <div className="mt-6">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{studio.name}</h3>
                                    <div className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-bold">
                                        ⭐ {studio.rating}
                                    </div>
                                </div>
                                <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed mb-8 font-medium">
                                    A professional {studio.location} studio featuring world-class equipment and elite acoustics for your next project.
                                </p>

                                <div className="flex flex-wrap gap-3 mb-10">
                                    {(studio.tags || ['Premium', 'Pro Gear', 'AC']).map(tag => (
                                        <span key={tag} className="px-3 py-1.5 rounded-xl bg-gray-50 dark:bg-white/5 text-[10px] font-bold text-gray-400 uppercase tracking-wider border border-gray-100 dark:border-white/5">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <button
                                    onClick={() => handleBookNow(studio)}
                                    className="w-full py-5 rounded-2xl bg-gray-950 dark:bg-white text-white dark:text-gray-950 font-black text-lg transition-all duration-300 shadow-2xl hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white group/btn flex items-center justify-center gap-3 active:scale-[0.98]"
                                >
                                    <span>Reserve Space</span>
                                    <svg className="w-6 h-6 transform group-hover/btn:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {studios.length === 0 && (
                <div className="text-center py-20 bg-gray-50 dark:bg-[#16161b] rounded-3xl border border-dashed border-gray-200 dark:border-white/5">
                    <p className="text-gray-500">No studios available at the moment.</p>
                </div>
            )}
        </div>
    );
};

export default StudioList;
