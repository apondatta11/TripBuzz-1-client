import React from 'react';
import { Link } from 'react-router';
import { GiWaveSurfer } from 'react-icons/gi';
import { MapPin, Phone, Mail, Clock, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <div className='mt-24'>
            <footer className="footer bg-card border-t border-border text-foreground p-10">
                <div className="max-w-7xl mx-auto w-full">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <aside className="space-y-4 md:col-span-1">
                            <div className="flex items-center gap-2">
                                <GiWaveSurfer size={32} className="text-primary" />
                                <span className="text-2xl font-bold text-foreground">TripBuzz</span>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">
                                Providing unforgettable travel experiences and reliable tour packages since 2013. 
                                Your journey to amazing destinations starts here.
                            </p>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Heart className="h-4 w-4 text-destructive" />
                                <span>Made with love for travelers</span>
                            </div>
                        </aside>
                        <nav className="space-y-4 md:col-span-1">
                            <h6 className="footer-title text-lg font-semibold text-foreground">Explore</h6>
                            <div className="space-y-2">
                                <Link to="/allpackages" className="block link link-hover text-muted-foreground hover:text-primary transition-colors duration-200">
                                    All Packages
                                </Link>
                                <Link to="/about" className="block link link-hover text-muted-foreground hover:text-primary transition-colors duration-200">
                                    About Us
                                </Link>
                                <Link to="/auth/login" className="block link link-hover text-muted-foreground hover:text-primary transition-colors duration-200">
                                    Login
                                </Link>
                                <Link to="/auth/signup" className="block link link-hover text-muted-foreground hover:text-primary transition-colors duration-200">
                                    Sign Up
                                </Link>
                            </div>
                        </nav>
                        <nav className="space-y-4 md:col-span-1">
                            <h6 className="footer-title text-lg font-semibold text-foreground">Popular Destinations</h6>
                            <div className="space-y-2">
                                <a className="block link link-hover text-muted-foreground hover:text-primary transition-colors duration-200">
                                    Kashmir, India
                                </a>
                                <a className="block link link-hover text-muted-foreground hover:text-primary transition-colors duration-200">
                                    Dubai, UAE
                                </a>
                                <a className="block link link-hover text-muted-foreground hover:text-primary transition-colors duration-200">
                                    Tokyo, Japan
                                </a>
                                <a className="block link link-hover text-muted-foreground hover:text-primary transition-colors duration-200">
                                    Italy
                                </a>
                            </div>
                        </nav>
                        <nav className="space-y-4 md:col-span-1">
                            <h6 className="footer-title text-lg font-semibold text-foreground">Contact Us</h6>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                                    <span>123 Travel Street, Tourism City</span>
                                </div>
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                                    <span>+880 1234 567890</span>
                                </div>
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                                    <span>info@tripbuzz.com</span>
                                </div>
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <Clock className="h-4 w-4 text-primary flex-shrink-0" />
                                    <span>24/7 Customer Support</span>
                                </div>
                            </div>
                        </nav>
                    </div>
                    <div className="border-t border-border mt-8 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <aside className="text-center md:text-left">
                                <p className="text-muted-foreground">
                                    © {new Date().getFullYear()} TripBuzz. All rights reserved.
                                </p>
                            </aside>
                            <nav className="flex flex-wrap justify-center md:justify-end gap-6">
                                <a className="link link-hover text-muted-foreground hover:text-primary transition-colors duration-200 text-sm">
                                    Terms of use
                                </a>
                                <a className="link link-hover text-muted-foreground hover:text-primary transition-colors duration-200 text-sm">
                                    Privacy policy
                                </a>
                                <a className="link link-hover text-muted-foreground hover:text-primary transition-colors duration-200 text-sm">
                                    Cookie policy
                                </a>
                            </nav>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;