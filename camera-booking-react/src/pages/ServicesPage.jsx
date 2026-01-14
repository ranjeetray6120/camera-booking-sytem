import React from 'react';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import { Card } from '../components/ui';

const ServicesPage = () => {
    const services = [
        {
            title: 'Shaadi & Reception',
            icon: '💒',
            color: 'from-pink-500 to-rose-600',
            desc: 'Traditional and cinematic coverage of Indian weddings, from Haldi to the Grand Reception.',
            features: ['Full day coverage', '4K Cinematic Film', 'Traditional Album', 'Drone Coverage']
        },
        {
            title: 'Pre-Wedding Shoots',
            icon: '👩‍❤️‍👨',
            color: 'from-indigo-500 to-purple-600',
            desc: 'Romantic and artistic storytelling at Indias most scenic locations or our private sets.',
            features: ['Costume changes', 'Pro Makeup Artist', 'Music Video Edit', 'Aerial Shots']
        },
        {
            title: 'E-commerce & Catalog',
            icon: '📸',
            color: 'from-blue-500 to-cyan-600',
            desc: 'High-speed product photography for Amazon, Flipkart, and Instagram brands.',
            features: ['White BG Shots', 'Model Coordination', '24h Delivery', 'Bulk Pricing']
        },
        {
            title: 'Live Streaming',
            icon: '📡',
            color: 'from-orange-500 to-red-600',
            desc: 'Stream your events to relatives worldwide with zero lag and YouTube/FB integration.',
            features: ['HD Multi-cam', 'Private Links', 'Recording included', 'Chat Support']
        },
        {
            title: 'AC Studio Rental',
            icon: '🏢',
            color: 'from-emerald-500 to-teal-600',
            desc: 'Fully air-conditioned professional studios available across major Indian cities.',
            features: ['Makeup Room', 'High-speed Wifi', 'Assistant available', 'Tea/Coffee included']
        },
        {
            title: 'Fashion & Portfolio',
            icon: '👠',
            color: 'from-amber-500 to-orange-600',
            desc: 'Professional model portfolios and high-fashion editorial shoots in Mumbai/Delhi style.',
            features: ['Styling advice', 'Vogue-style edits', 'Digital Portfolio', 'Composite Cards']
        }
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-[#0e0e10] font-sans text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            <section className="pt-24 md:pt-48 pb-20 md:pb-32 relative overflow-hidden">
                {/* Background Blobs */}
                <div className="absolute top-0 left-0 -z-10 w-full h-full">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/5 rounded-full blur-[120px] animate-blob"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/5 rounded-full blur-[120px] animate-blob animation-delay-4000"></div>
                </div>

                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto mb-12 md:mb-24">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-white/5 border border-indigo-100 dark:border-white/10 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 mb-6 tracking-widest uppercase">
                            Premium Offerings
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black mb-6 md:mb-8 tracking-tighter">Elite Creative Services</h1>
                        <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                            We bridge the gap between imagination and reality with industry-leading talent and world-class equipment.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                        {services.map((service, index) => (
                            <div key={index} className="group glass-effect p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] transition-all duration-700 hover:-translate-y-4 cursor-default border-white/40 dark:border-white/5">
                                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-3xl bg-gradient-to-br ${service.color} flex items-center justify-center text-3xl md:text-4xl mb-8 md:mb-10 shadow-2xl transform group-hover:rotate-6 transition-transform rotate-0`}>
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 tracking-tight">{service.title}</h3>
                                <p className="text-gray-500 dark:text-gray-400 mb-8 md:mb-10 text-base md:text-lg font-medium leading-relaxed">{service.desc}</p>
                                <ul className="space-y-4">
                                    {service.features.map((feat, fIdx) => (
                                        <li key={fIdx} className="text-sm flex items-center gap-3 text-gray-700 dark:text-gray-300 font-bold">
                                            <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                                            {feat}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};
export default ServicesPage;
