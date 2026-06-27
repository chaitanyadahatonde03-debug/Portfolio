import React, { useState, useEffect } from 'react';
import { FiArrowDown, FiDownload, FiMail } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';

/**
 * Hero Section
 * Full-screen intro with typing animation, CTA buttons, and floating decorations
 */

// Typing Effect Hook
function useTypingEffect(words, speed = 100, pause = 1800) {
    const [displayText, setDisplayText] = useState('');
    const [wordIndex, setWordIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[wordIndex];
        let timeout;

        if (!isDeleting && charIndex < currentWord.length) {
            timeout = setTimeout(() => setCharIndex((c) => c + 1), speed);
        } else if (!isDeleting && charIndex === currentWord.length) {
            timeout = setTimeout(() => setIsDeleting(true), pause);
        } else if (isDeleting && charIndex > 0) {
            timeout = setTimeout(() => setCharIndex((c) => c - 1), speed / 2);
        } else if (isDeleting && charIndex === 0) {
            setIsDeleting(false);
            setWordIndex((i) => (i + 1) % words.length);
        }

        return () => clearTimeout(timeout);
    }, [charIndex, isDeleting, wordIndex, words, speed, pause]);

    useEffect(() => {
        setDisplayText(words[wordIndex].slice(0, charIndex));
    }, [charIndex, wordIndex, words]);

    return displayText;
}

const Hero = ({ darkMode }) => {
    const titles = [
        'Full Stack Developer',
        'Java Specialist',
        'Cloud Architect',
        'GenAI Engineer',
        'Problem Solver',
    ];

    const typedText = useTypingEffect(titles, 90, 2000);

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
        >
            {/* Background decorative elements */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Glowing orbs */}
                <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl float-anim" />
                <div
                    className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl float-anim"
                    style={{ animationDelay: '3s' }}
                />
                <div
                    className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-pink-500/10 blur-2xl float-anim"
                    style={{ animationDelay: '1.5s' }}
                />
            </div>

            {/* Main content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
                {/* Left: Text Content */}
                <div>
                    {/* Greeting badge */}
                    <div
                        data-aos="fade-down"
                        data-aos-delay="100"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 ${darkMode
                            ? 'glass border border-cyan-500/30 text-cyan-400'
                            : 'bg-indigo-100 border border-indigo-300 text-indigo-700'
                            }`}
                    >
                        <span className="w-2 h-2 rounded-full bg-cyan-400 pulse-glow inline-block" />
                        Available for Opportunities
                    </div>

                    {/* Name */}
                    <h1
                        data-aos="fade-right"
                        data-aos-delay="200"
                        className={`text-5xl md:text-6xl lg:text-7xl font-black mb-4 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'
                            }`}
                    >
                        Hi, I'm{' '}
                        <span className="gradient-text">Chaitanya</span>
                    </h1>

                    {/* Typing Effect */}
                    <div
                        data-aos="fade-right"
                        data-aos-delay="300"
                        className={`text-2xl md:text-3xl font-bold mb-4 h-10 ${darkMode ? 'text-gray-200' : 'text-gray-700'
                            }`}
                    >
                        <span className="typing-cursor">{typedText}</span>
                    </div>

                    {/* Headline */}
                    <p
                        data-aos="fade-right"
                        data-aos-delay="400"
                        className={`text-lg md:text-xl font-semibold mb-3 leading-snug ${darkMode ? 'text-cyan-300' : 'text-indigo-700'
                            }`}
                    >
                        Building the Future with Java, Cloud, and Generative AI.
                    </p>

                    {/* Sub-headline */}
                    <p
                        data-aos="fade-right"
                        data-aos-delay="500"
                        className={`text-base md:text-lg mb-8 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'
                            }`}
                    >
                        B-Tech CSE student specializing in scalable Full Stack solutions.
                        Passionate about architecting robust systems, deploying on the Cloud, and
                        building intelligent AI-powered applications.
                    </p>

                    {/* CTA Buttons */}
                    <div data-aos="fade-up" data-aos-delay="600" className="flex flex-wrap gap-4 mb-8">
                        <a
                            href="#projects"
                            className="btn-primary px-6 py-3 rounded-full font-semibold text-white shadow-lg shadow-cyan-500/25"
                        >
                            <span>View Projects</span>
                        </a>
                        <a
                            href="#contact"
                            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold border transition-all duration-300 hover:-translate-y-1 ${darkMode
                                ? 'border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10'
                                : 'border-indigo-500 text-indigo-600 hover:bg-indigo-50'
                                }`}
                        >
                            <FiMail size={16} />
                            Contact Me
                        </a>
                    </div>

                    {/* Social Links */}
                    <div data-aos="fade-up" data-aos-delay="700" className="flex items-center gap-4">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className={`p-3 rounded-full transition-all duration-300 hover:-translate-y-1 ${darkMode
                                ? 'glass border border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/50'
                                : 'bg-white border border-gray-200 text-gray-700 hover:text-indigo-600 shadow-sm'
                                }`}
                        >
                            <SiGithub size={20} />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className={`p-3 rounded-full transition-all duration-300 hover:-translate-y-1 ${darkMode
                                ? 'glass border border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/50'
                                : 'bg-white border border-gray-200 text-gray-700 hover:text-indigo-600 shadow-sm'
                                }`}
                        >
                            <FaLinkedin size={20} />
                        </a>
                        <span className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                            Let's connect!
                        </span>
                    </div>
                </div>

                {/* Right: Visual Element */}
                <div
                    data-aos="zoom-in"
                    data-aos-delay="400"
                    className="hidden lg:flex justify-center items-center"
                >
                    <div className="relative w-80 h-80">
                        {/* Rotating ring */}
                        <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-spin"
                            style={{ animationDuration: '20s' }} />
                        <div className="absolute inset-4 rounded-full border border-purple-500/30 animate-spin"
                            style={{ animationDuration: '15s', animationDirection: 'reverse' }} />

                        {/* Center avatar placeholder */}
                        <div className="absolute inset-8 rounded-full glass border border-cyan-500/40 flex flex-col items-center justify-center pulse-glow">
                            <div className="text-5xl mb-2">👨‍💻</div>
                            <div className="text-xs text-cyan-400 font-mono">Chaitanya.exe</div>
                        </div>

                        {/* Floating tech badges */}
                        {[
                            { label: 'Java', top: '-8px', left: '50%', color: 'bg-orange-500' },
                            { label: 'AWS', top: '50%', left: '-8px', color: 'bg-yellow-500' },
                            { label: 'React', bottom: '-8px', left: '50%', color: 'bg-cyan-500' },
                            { label: 'AI', top: '50%', right: '-8px', color: 'bg-purple-500' },
                        ].map((badge, i) => (
                            <div
                                key={badge.label}
                                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                                style={{ top: badge.top, left: badge.left, right: badge.right, bottom: badge.bottom }}
                            >
                                <span
                                    className={`${badge.color} text-white text-xs font-bold px-2 py-1 rounded-lg shadow-lg`}
                                >
                                    {badge.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <a
                href="#about"
                aria-label="Scroll to About section"
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce"
            >
                <span className={`text-xs font-medium ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    Scroll Down
                </span>
                <FiArrowDown className={darkMode ? 'text-cyan-400' : 'text-indigo-500'} />
            </a>
        </section>
    );
};

export default Hero;
