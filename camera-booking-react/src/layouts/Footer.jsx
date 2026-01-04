import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui';

const Footer = () => {
    return (
        <footer className="bg-gray-900 dark:bg-black pt-20 pb-10 text-white relative z-10 transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
                    <div className="md:w-1/3">
                        <span className="text-3xl font-bold tracking-tight mb-6 block">
                            Camera<span className="text-indigo-500">Booking</span>
                        </span>
                        <p className="text-gray-400 text-lg leading-relaxed max-w-xs">
                            The leading platform for professional photography and videography services.
                            Captured moments, timeless memories.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-20 md:w-2/3 justify-start md:justify-end">
                        <div>
                            <h4 className="text-lg font-semibold mb-6">Company</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><Link to="/about" className="hover:text-indigo-400 transition-colors">About Us</Link></li>
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Press</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-6">Support</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Help Center</a></li>
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a></li>
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
                                <li><Link to="/contact" className="hover:text-indigo-400 transition-colors">Contact Us</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-6">Social</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Instagram</a></li>
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Twitter</a></li>
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Facebook</a></li>
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">LinkedIn</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Camera Booking Platform. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-white/10">English (US)</Button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
