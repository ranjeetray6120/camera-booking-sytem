import React from 'react';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import StudioList from '../features/media/StudioList';

const Explore = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-[#0e0e10] font-sans text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            <section className="pt-24 md:pt-48 pb-20 md:pb-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="relative rounded-[2rem] md:rounded-[4rem] p-8 md:p-16 mb-12 md:mb-24 overflow-hidden text-center text-white shadow-3xl group">
                        {/* Background Image/Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-700 to-indigo-900 z-0"></div>
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-32 -mt-32 blur-[100px] animate-pulse"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/20 rounded-full -ml-20 -mb-20 blur-[80px] animate-blob"></div>

                        <div className="relative z-10">
                            <h1 className="text-4xl md:text-7xl font-black mb-4 md:mb-6 tracking-tighter">Discover Your Space</h1>
                            <p className="text-indigo-100 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                                Join 5,000+ crews who trust our curated selection of high-end photography and cinema studios.
                            </p>
                        </div>
                    </div>

                    <div className="glass-effect rounded-[2rem] md:rounded-[4rem] p-4 md:p-10 shadow-2xl border-white/20 dark:border-white/5">
                        <StudioList />
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Explore;
