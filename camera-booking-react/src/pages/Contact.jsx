import React, { useState } from 'react';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import { Button, Card } from '../components/ui';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you! Your message has been sent. We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#0e0e10] font-sans text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            <section className="pt-24 md:pt-32 pb-12 md:pb-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start">
                        {/* Info Column */}
                        <div className="space-y-8 md:space-y-12">
                            <div>
                                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 md:mb-6 tracking-tight">Let's talk about <br />your next <span className="text-indigo-500">Big Project</span></h1>
                                <p className="text-lg text-gray-500 dark:text-gray-400 max-w-md">
                                    Have a question or looking for a specific studio setup? Reach out to our team — we're here to help.
                                </p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-2xl">📍</div>
                                    <div>
                                        <h4 className="font-bold text-lg">Our Location</h4>
                                        <p className="text-gray-500 dark:text-gray-400">123 Creative Hub, Silicon Valley, CA</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center text-2xl">📧</div>
                                    <div>
                                        <h4 className="font-bold text-lg">Email Us</h4>
                                        <p className="text-gray-500 dark:text-gray-400">support@camerabooking.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-2xl">📞</div>
                                    <div>
                                        <h4 className="font-bold text-lg">Phone</h4>
                                        <p className="text-gray-500 dark:text-gray-400">+1 (555) 123-4567</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Column */}
                        <Card className="p-6 md:p-12 dark:bg-[#16161b] border-gray-100 dark:border-white/5 shadow-2xl rounded-[2rem] md:rounded-[2.5rem]">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-5 py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 focus:border-indigo-500 outline-none transition-all"
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold ml-1">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            className="w-full px-5 py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 focus:border-indigo-500 outline-none transition-all"
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold ml-1">Subject</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-5 py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 focus:border-indigo-500 outline-none transition-all"
                                        placeholder="How can we help?"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold ml-1">Message</label>
                                    <textarea
                                        rows="5"
                                        required
                                        className="w-full px-5 py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 focus:border-indigo-500 outline-none transition-all resize-none"
                                        placeholder="Your message here..."
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>
                                <Button fullWidth size="lg" className="rounded-xl h-14 bg-gradient-to-r from-indigo-600 to-purple-600 border-0 shadow-lg shadow-indigo-500/20">
                                    Send Message
                                </Button>
                            </form>
                        </Card>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Contact;
