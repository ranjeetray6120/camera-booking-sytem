import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui';

const Footer = () => {
    return (
        <footer className="bg-slate-50 dark:bg-[#0e0e10] pt-12 md:pt-20 pb-10 text-slate-900 dark:text-white relative z-10 transition-colors duration-300 border-t border-slate-200 dark:border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
                    <div className="md:w-1/3">
                        <Link to="/" className="text-3xl font-black tracking-tight mb-6 flex items-center gap-2 group">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-xl shadow-lg shadow-indigo-500/20">
                                C
                            </div>
                            <span className="text-slate-900 dark:text-white">Camera</span><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">Booking</span>
                        </Link>
                        <p className="text-slate-500 dark:text-gray-400 text-lg leading-relaxed max-w-xs">
                            The leading platform for professional photography and videography services.
                            Captured moments, timeless memories.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-20 md:w-2/3 justify-start md:justify-end">
                        <div>
                            <h4 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Company</h4>
                            <ul className="space-y-4 text-slate-500 dark:text-gray-400">
                                <li><Link to="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About Us</Link></li>
                                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Press</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Support</h4>
                            <ul className="space-y-4 text-slate-500 dark:text-gray-400">
                                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Help Center</a></li>
                                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms of Service</a></li>
                                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
                                <li><Link to="/contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact Us</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Social</h4>
                            <ul className="space-y-4 text-slate-500 dark:text-gray-400">
                                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Instagram</a></li>
                                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Twitter</a></li>
                                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Facebook</a></li>
                                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">LinkedIn</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-200 dark:border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-500 dark:text-gray-500 text-sm font-medium">
                        &copy; {new Date().getFullYear()} Camera Booking Platform. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        <Button variant="ghost" size="sm" className="text-slate-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 font-bold">English (US)</Button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
