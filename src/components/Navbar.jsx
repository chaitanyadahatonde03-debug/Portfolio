import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

/**
 * Navbar Component
 * Fixed top navigation with dark/light mode toggle and mobile hamburger menu
 */
const Navbar = ({ darkMode, toggleMode }) => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { label: 'Home', href: '#hero' },
        { label: 'About', href: '#about' },
        { label: 'Skills', href: '#skills' },
        { label: 'Projects', href: '#projects' },
        { label: 'Contact', href: '#contact' },
    ];

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                    ? darkMode
                        ? 'glass border-b border-white/10 shadow-lg shadow-cyan-500/5'
                        : 'glass-light border-b border-black/10 shadow-lg'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#hero" className="text-xl font-black gradient-text tracking-wider">
                    &lt;CD /&gt;
                </a>

                {/* Desktop Nav Links */}
                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                className={`text-sm font-medium hover:text-cyan-400 transition-colors duration-200 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                                    }`}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Right Side Controls */}
                <div className="flex items-center gap-4">
                    {/* Dark/Light Mode Toggle */}
                    <button
                        onClick={toggleMode}
                        aria-label="Toggle dark/light mode"
                        className={`p-2 rounded-full transition-all duration-300 ${darkMode
                                ? 'bg-yellow-400/10 text-yellow-400 hover:bg-yellow-400/20'
                                : 'bg-indigo-500/10 text-indigo-600 hover:bg-indigo-500/20'
                            }`}
                    >
                        {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
                    </button>

                    {/* Mobile hamburger */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        className={`md:hidden p-2 rounded-full transition-colors ${darkMode ? 'text-white hover:text-cyan-400' : 'text-gray-700 hover:text-indigo-600'
                            }`}
                    >
                        {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {menuOpen && (
                <div
                    className={`md:hidden px-6 pb-4 transition-all duration-300 ${darkMode ? 'glass' : 'glass-light'
                        }`}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className={`block py-2 text-sm font-medium hover:text-cyan-400 transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-700'
                                }`}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
