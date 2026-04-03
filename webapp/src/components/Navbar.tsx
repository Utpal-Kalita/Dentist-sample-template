import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const links = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'About', path: '/about' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <header className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-6 lg:px-20 py-4 sticky top-0 bg-white/95 dark:bg-background-dark/95 backdrop-blur-md z-50">
            <Link to="/" className="flex items-center gap-2">
                <div className="text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-3xl">dentistry</span>
                </div>
                <h2 className="text-heading dark:text-slate-100 text-xl font-bold tracking-tight">Sample Dental Clinic</h2>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        to={link.path}
                        className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === link.path
                            ? 'text-primary font-bold'
                            : 'text-slate-600 dark:text-slate-300'
                            }`}
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>

            {/* Desktop CTA */}
            <div className="flex items-center gap-4">
                <a
                    href="tel:+15551234567"
                    className="hidden lg:flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors mr-2"
                >
                    <span className="material-symbols-outlined">call</span>
                    +1 (555) 123-4567
                </a>
                <Link
                    to="/contact"
                    className="hidden sm:flex items-center justify-center rounded-lg h-10 px-6 bg-accent text-white text-sm font-bold transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-accent/20"
                >
                    Book Appointment
                </Link>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-slate-900 dark:text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-white dark:bg-background-dark border-b border-slate-100 dark:border-slate-800 flex flex-col items-center py-6 shadow-xl md:hidden">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="w-full text-center py-3 text-slate-700 dark:text-slate-200 font-medium active:bg-slate-50 dark:active:bg-slate-800"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href="tel:+15551234567"
                        className="mt-6 flex items-center justify-center gap-2 rounded-lg h-12 w-[90%] bg-primary/10 text-primary font-bold"
                        onClick={() => setIsOpen(false)}
                    >
                        <span className="material-symbols-outlined">call</span>
                        Call +1 (555) 123-4567
                    </a>
                    <Link
                        to="/contact"
                        className="mt-3 flex items-center justify-center rounded-lg h-12 w-[90%] bg-accent text-white font-bold shadow-lg shadow-accent/20"
                        onClick={() => setIsOpen(false)}
                    >
                        Book Appointment
                    </Link>
                </div>
            )}
        </header>
    );
}
