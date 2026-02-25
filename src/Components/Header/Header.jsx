import React from 'react';
import { Link } from 'react-router-dom';
const Header = () => {
    return (
        <header className="bg-gradient-to-r from-slate-900 via-blue-900 to-cyan-700 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <h1 className="text-2xl font-bold text-cyan-300">My App</h1>
                    <nav className="hidden md:block">
                        <ul className="flex space-x-8">
                            <li><Link to="/" className="text-cyan-200 hover:text-cyan-400 transition-colors">Home</Link></li>
                            <li><Link to="/about" className="text-cyan-200 hover:text-cyan-400 transition-colors">About</Link></li>
                            <li><Link to="/contact" className="text-cyan-200 hover:text-cyan-400 transition-colors">Contact</Link></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;