import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { FiMail, FiHeart } from 'react-icons/fi';

/**
 * Footer Component
 * Logo, links, copyright
 */
const Footer = ({ darkMode }) => {
    const navLinks = [
        { label: 'Home', href: '#hero' },
        { label: 'About', href: '#about' },
        { label: 'Skills', href: '#skills' },
        { label: 'Projects', href: '#projects' },
        { label: 'Contact', href: '#contact' },
    ];

    return (
        <footer className={`relative py-12 px-6 border-t ${darkMode ? 'border-white/10' : 'border-gray-200'
            }`}>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Logo & tagline */}
                    <div className="text-center md:text-left">
                        <a href="#hero" className="text-2xl font-black gradient-text block mb-1">
                            &lt;CD /&gt;
                        </a>
                        <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                            Chaitanya Dahatonde — B-Tech CSE
                        </p>
                    </div>

                    {/* Nav */}
                    <ul className="flex flex-wrap justify-center gap-6">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <a
                                    href={link.href}
                                    className={`text-sm font-medium hover:text-cyan-400 transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-500'
                                        }`}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Social */}
                    <div className="flex items-center gap-3">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className={`p-2.5 rounded-full border transition-all duration-300 hover:-translate-y-1 ${darkMode
                                ? 'border-white/10 text-gray-400 hover:text-white hover:border-white/30 glass'
                                : 'border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-400 bg-white'
                                }`}
                        >
                            <SiGithub size={16} />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className={`p-2.5 rounded-full border transition-all duration-300 hover:-translate-y-1 ${darkMode
                                ? 'border-white/10 text-gray-400 hover:text-blue-400 hover:border-blue-400/40 glass'
                                : 'border-gray-200 text-gray-500 hover:text-blue-600 hover:border-blue-400 bg-white'
                                }`}
                        >
                            <FaLinkedin size={16} />
                        </a>
                        <a
                            href="mailto:chaitanyadahatonde9@gmail.com"
                            aria-label="Email"
                            className={`p-2.5 rounded-full border transition-all duration-300 hover:-translate-y-1 ${darkMode
                                ? 'border-white/10 text-gray-400 hover:text-cyan-400 hover:border-cyan-400/40 glass'
                                : 'border-gray-200 text-gray-500 hover:text-indigo-600 hover:border-indigo-400 bg-white'
                                }`}
                        >
                            <FiMail size={16} />
                        </a>
                    </div>
                </div>

                {/* Divider */}
                <div className={`my-8 h-px ${darkMode
                    ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent'
                    : 'bg-gradient-to-r from-transparent via-gray-300 to-transparent'
                    }`} />

                {/* Copyright */}
                <p className={`text-center text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    © {new Date().getFullYear()} Chaitanya Dahatonde. Built with{' '}
                    <FiHeart className="inline text-pink-500" /> using React & Tailwind CSS.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
