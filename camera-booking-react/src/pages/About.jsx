import React from 'react';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import { Button, Card } from '../components/ui';

const About = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-[#0e0e10] font-sans text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in">
                        We believe in <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Perfect Moments</span>
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Camera Booking is a revolutionary platform connecting creators with premium spaces and expert talent. Founded in 2025, we've helped thousands of people capture memories that last a lifetime.
                    </p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 bg-gray-50 dark:bg-[#16161b]">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <div className="rounded-3xl overflow-hidden shadow-2xl skew-y-2 hover:skew-y-0 transition-transform duration-700">
                                <img
                                    src="/images/about-mission.png"
                                    alt="Our Mission"
                                    className="w-full h-[500px] object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -z-10"></div>
                        </div>
                        <div className="space-y-8">
                            <h2 className="text-4xl font-bold">Our Mission</h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                                Our mission is to democratize high-end production tools. Whether you're a professional filmmaker or a couple planning a wedding, we provide the infrastructure needed to turn your vision into reality.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    'Premium quality equipment in every studio',
                                    'Seamless real-time live streaming',
                                    'Support for independent creators',
                                    'AI-powered booking management'
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3">
                                        <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-500 flex items-center justify-center text-sm">✓</span>
                                        <span className="font-medium text-gray-700 dark:text-gray-300">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { label: 'Studios', value: '500+' },
                            { label: 'Photographers', value: '2k+' },
                            { label: 'Bookings', value: '50k+' },
                            { label: 'Countries', value: '12' },
                        ].map((stat, idx) => (
                            <div key={idx} className="text-center p-8 rounded-3xl bg-indigo-50 dark:bg-white/5 border border-indigo-100 dark:border-white/10">
                                <p className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">{stat.value}</p>
                                <p className="text-gray-500 dark:text-gray-400 font-medium">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default About;
