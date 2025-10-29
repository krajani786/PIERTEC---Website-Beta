
import React, { useState } from 'react';

const Logo: React.FC = () => (
    <div className="flex items-center space-x-2">
        <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        <span className="text-xl font-bold text-white">Nexus</span>
    </div>
);


const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { href: '#services', label: 'Services' },
        { href: '#portfolio', label: 'Work' },
        { href: '#contact', label: 'Contact' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-sm shadow-md shadow-indigo-500/10">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Logo />
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className="text-slate-300 hover:text-indigo-400 transition-colors duration-300">
                            {link.label}
                        </a>
                    ))}
                     <a href="#contact" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300">
                        Get Started
                    </a>
                </nav>
                <div className="md:hidden">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-300 focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                        </svg>
                    </button>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden bg-slate-800">
                    <nav className="flex flex-col items-center space-y-4 px-6 py-4">
                        {navLinks.map((link) => (
                            <a key={link.href} href={link.href} className="text-slate-300 hover:text-indigo-400 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
                                {link.label}
                            </a>
                        ))}
                         <a href="#contact" className="w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
                            Get Started
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
