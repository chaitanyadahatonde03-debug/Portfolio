import React from 'react';
import {
    FiCode, FiCpu, FiZap, FiTarget,
    FiCheckCircle
} from 'react-icons/fi';

/**
 * About Section
 * Personal bio, highlights, and stats
 */
const About = ({ darkMode }) => {
    const highlights = [
        { icon: <FiCode />, title: 'Full Stack Developer', desc: 'End-to-end Java + React applications' },
        { icon: <FiCpu />, title: 'Cloud Architect', desc: 'Scalable AWS deployments & DevOps' },
        { icon: <FiZap />, title: 'GenAI Engineer', desc: 'LLM integrations & AI-powered apps' },
        { icon: <FiTarget />, title: 'Problem Solver', desc: 'Complex systems made elegant' },
    ];

    const stats = [
        { value: '10+', label: 'Projects Completed' },
        { value: '5+', label: 'Technologies Mastered' },
        { value: '2+', label: 'Years Learning' },
        { value: '∞', label: 'Passion for Code' },
    ];

    const traits = [
        'Microservices Architecture',
        'Agile Development',
        'Clean Code Standards',
        'Continuous Learning',
        'Team Collaboration',
        'Open Source Contributor',
    ];

    return (
        <section
            id="about"
            className={`py-24 px-6 relative ${darkMode ? '' : ''}`}
        >
            {/* Section border top */}
            <div className={`absolute top-0 left-0 w-full h-px ${darkMode ? 'bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent'
                    : 'bg-gradient-to-r from-transparent via-indigo-300 to-transparent'
                }`} />

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16" data-aos="fade-up">
                    <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${darkMode ? 'text-cyan-400' : 'text-indigo-600'
                        }`}>
                        Get to Know Me
                    </p>
                    <h2 className={`text-4xl md:text-5xl font-black section-title ${darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                        About Me
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Text */}
                    <div data-aos="fade-right">
                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 ${darkMode
                                ? 'glass border border-cyan-500/30 text-cyan-400'
                                : 'bg-indigo-100 border border-indigo-200 text-indigo-700'
                            }`}>
                            <span>🎓</span> B-Tech CSE Student
                        </div>

                        <p className={`text-lg leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                            }`}>
                            I'm <strong className="text-cyan-400">Chaitanya Dahatonde</strong>, a passionate Computer Science
                            Engineering student with a deep love for building software that solves real-world problems.
                            My journey revolves around the <strong>Java ecosystem</strong> — from Core to Advanced Java,
                            Spring Boot microservices, and cloud-native architectures.
                        </p>

                        <p className={`text-lg leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                            }`}>
                            What excites me most is the intersection of <strong className="text-purple-400">modern AI frameworks</strong> and
                            full-stack engineering. I love integrating Large Language Models into real applications,
                            building intelligent chatbots, and leveraging Generative AI to automate complex workflows.
                        </p>

                        <p className={`text-lg leading-relaxed mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                            }`}>
                            Beyond code, I believe great software is built through <strong>curiosity, clean architecture</strong>,
                            and an unwavering commitment to continuous learning. Every complex problem is just an
                            exciting puzzle waiting to be solved.
                        </p>

                        {/* Trait chips */}
                        <div className="flex flex-wrap gap-2">
                            {traits.map((trait) => (
                                <span
                                    key={trait}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 cursor-default ${darkMode
                                            ? 'glass border border-white/10 text-gray-300'
                                            : 'bg-white border border-gray-200 text-gray-700 shadow-sm'
                                        }`}
                                >
                                    <FiCheckCircle size={12} className={darkMode ? 'text-cyan-400' : 'text-indigo-500'} />
                                    {trait}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Right: Highlights + Stats */}
                    <div data-aos="fade-left">
                        {/* Highlight Cards */}
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            {highlights.map((item, i) => (
                                <div
                                    key={item.title}
                                    data-aos="zoom-in"
                                    data-aos-delay={i * 100}
                                    className={`p-4 rounded-2xl card-hover cursor-default ${darkMode
                                            ? 'glass border border-white/10 hover:border-cyan-500/30'
                                            : 'bg-white border border-gray-200 hover:border-indigo-300 shadow-sm'
                                        }`}
                                >
                                    <div className={`text-2xl mb-2 ${darkMode ? 'text-cyan-400' : 'text-indigo-500'}`}>
                                        {item.icon}
                                    </div>
                                    <h3 className={`font-bold text-sm mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                        {item.title}
                                    </h3>
                                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className={`p-6 rounded-2xl ${darkMode
                                ? 'glass border border-white/10'
                                : 'bg-white border border-gray-200 shadow-sm'
                            }`}>
                            <div className="grid grid-cols-4 gap-4 text-center">
                                {stats.map((stat, i) => (
                                    <div key={stat.label} data-aos="fade-up" data-aos-delay={i * 100}>
                                        <div className={`text-2xl font-black gradient-text mb-1`}>
                                            {stat.value}
                                        </div>
                                        <div className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'
                                            }`}>
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
