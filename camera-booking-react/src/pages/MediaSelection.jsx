import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import ComparisonSlider from '../features/media/ComparisonSlider';
import { Button } from '../components/ui';

const MediaSelection = () => {
    const [selectedView, setSelectedView] = useState('comparison'); // 'grid' or 'comparison'
    const [currentShotIndex, setCurrentShotIndex] = useState(0);
    const [progress, setProgress] = useState(0);

    const navigate = useNavigate();

    // Simulating progress animation
    useEffect(() => {
        const timer = setTimeout(() => setProgress(85), 500);
        return () => clearTimeout(timer);
    }, []);

    const sessionMedia = [
        { id: 1, raw: '/images/studio-hero.png', enhanced: '/images/premium-studio-hero.png', type: 'portrait' },
        { id: 2, raw: '/images/dashboard-hero.png', enhanced: '/images/premium-studio-hero.png', type: 'environmental' },
        { id: 3, raw: '/images/live-stream-preview.png', enhanced: '/images/premium-studio-hero.png', type: 'candid' },
        { id: 4, raw: '/images/about-mission.png', enhanced: '/images/premium-studio-hero.png', type: 'detail' },
    ];

    const currentMedia = sessionMedia[currentShotIndex];

    const handleApprove = () => {
        window.showToast({
            title: 'Selections Approved',
            message: '48 enhanced shots have been added to your final collection.',
            type: 'SUCCESS'
        });
        setTimeout(() => navigate('/dashboard'), 2000);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#0e0e10] font-sans text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            <section className="pt-24 md:pt-48 pb-16 md:pb-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
                        {/* Sidebar Status */}
                        <div className="w-full lg:w-1/3 lg:sticky lg:top-48">
                            <div className="glass-effect p-10 rounded-[3.5rem] shadow-2xl space-y-8 border-white/40 dark:border-white/5">
                                <div>
                                    <div className="text-[10px] font-black tracking-widest text-indigo-500 uppercase mb-3">AI Culling Service</div>
                                    <h1 className="text-4xl font-black tracking-tighter mb-4">Visual Selection</h1>
                                    <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                                        Our AI engine is processing your session to identify the most atmospheric shots and apply cinematic enhancements.
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    <div className="p-6 rounded-[2rem] bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20">
                                        <div className="flex justify-between items-center mb-4">
                                            <span className="text-sm font-bold">Processing Status</span>
                                            <span className="text-indigo-600 dark:text-indigo-400 font-bold">{progress}%</span>
                                        </div>
                                        <div className="w-full h-3 bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.5)] transition-all duration-1000 ease-out"
                                                style={{ width: `${progress}%` }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-6 glass-effect rounded-[2rem] text-center border-indigo-100 dark:border-white/5">
                                            <div className="text-2xl font-black mb-1">142</div>
                                            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Raw Shots</div>
                                        </div>
                                        <div className="p-6 glass-effect rounded-[2rem] text-center border-indigo-100 dark:border-white/5">
                                            <div className="text-2xl font-black mb-1">48</div>
                                            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Enhanced</div>
                                        </div>
                                    </div>
                                </div>

                                <Button
                                    fullWidth
                                    onClick={handleApprove}
                                    className="h-18 rounded-[2rem] bg-gray-950 dark:bg-white text-white dark:text-gray-950 font-black text-lg shadow-2xl hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 transition-all"
                                >
                                    Approve Selections
                                </Button>
                            </div>
                        </div>

                        {/* Main Viewport */}
                        <div className="lg:w-2/3 space-y-10">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setSelectedView('comparison')}
                                        className={`px-8 py-3 rounded-2xl font-black text-sm transition-all ${selectedView === 'comparison' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/20' : 'glass-effect text-gray-500 hover:text-gray-900 dark:hover:text-white border-white/20'}`}
                                    >
                                        Comparison View
                                    </button>
                                    <button
                                        onClick={() => setSelectedView('grid')}
                                        className={`px-8 py-3 rounded-2xl font-black text-sm transition-all ${selectedView === 'grid' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/20' : 'glass-effect text-gray-500 hover:text-gray-900 dark:hover:text-white border-white/20'}`}
                                    >
                                        Batch Grid
                                    </button>
                                </div>
                                <div className="text-sm font-bold text-gray-400">
                                    Shot {currentShotIndex + 1} of {sessionMedia.length}
                                </div>
                            </div>

                            {selectedView === 'comparison' ? (
                                <div className="space-y-12 animate-fade-in">
                                    <ComparisonSlider
                                        key={currentMedia.id} // Re-render on change
                                        beforeImage={currentMedia.raw}
                                        afterImage={currentMedia.enhanced}
                                    />

                                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 md:gap-6">
                                        {sessionMedia.map((m, i) => (
                                            <div
                                                key={m.id}
                                                onClick={() => setCurrentShotIndex(i)}
                                                className={`aspect-square rounded-3xl overflow-hidden cursor-pointer border-4 transition-all duration-300 ${i === currentShotIndex ? 'border-indigo-500 scale-105 shadow-2xl' : 'border-transparent opacity-50 hover:opacity-100 hover:scale-105'}`}
                                            >
                                                <img src={m.raw} className="w-full h-full object-cover" alt={`Thumb ${m.id}`} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 animate-fade-in">
                                    {sessionMedia.map((m, i) => (
                                        <div key={m.id} className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all">
                                            <img src={m.enhanced} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Grid Item" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end justify-between">
                                                <span className="text-white font-bold text-sm">Shot #{m.id}</span>
                                                <div className="w-8 h-8 rounded-full bg-white text-indigo-600 flex items-center justify-center">
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default MediaSelection;
