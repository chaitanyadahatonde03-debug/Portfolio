import React, { useState } from 'react';
import {
    FiExternalLink, FiGithub, FiCloud, FiCpu, FiLayers, FiMessageSquare
} from 'react-icons/fi';
import { SiSpringboot, SiDocker, SiReact, SiOpenai } from 'react-icons/si';
import { FaAws, FaJava } from 'react-icons/fa';

/**
 * Projects Section
 * Featured project cards with tech tags, hover effects, and links
 */
const Projects = ({ darkMode }) => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const projects = [
        {
            id: 0,
            title: 'CloudMesh — Microservices Platform',
            subtitle: 'Java-Based Microservices on AWS',
            category: 'Cloud & Backend',
            categoryColor: 'from-orange-500 to-yellow-500',
            icon: <FiCloud size={28} />,
            iconColor: 'text-yellow-400',
            bgAccent: 'from-orange-500/10 to-yellow-500/5',
            borderHover: 'border-orange-500/40',
            description:
                'A production-grade microservices architecture built with Java and Spring Boot, featuring API Gateway, Service Discovery (Eureka), and deployed on AWS EC2 with containerization via Docker.',
            longDesc: [
                'Service-to-service REST communication with Feign Client',
                'Centralized configuration server and distributed tracing',
                'CI/CD pipeline using Jenkins for automated deployments',
                'Auto-scaling with AWS EC2 and Load Balancer integration',
                'Containerized with Docker Compose for consistent environments',
            ],
            tech: [
                { label: 'Java 17', icon: <FaJava /> },
                { label: 'Spring Boot', icon: <SiSpringboot /> },
                { label: 'Docker', icon: <SiDocker /> },
                { label: 'AWS EC2', icon: <FaAws /> },
                { label: 'Spring Cloud', icon: <FiLayers /> },
            ],
            status: 'Production',
            statusColor: 'bg-green-500',
        },
        {
            id: 1,
            title: 'SmartDesk — AI-Powered Support App',
            subtitle: 'Full Stack Web App with GenAI Chatbot',
            category: 'Full Stack + AI',
            categoryColor: 'from-purple-500 to-pink-500',
            icon: <FiMessageSquare size={28} />,
            iconColor: 'text-purple-400',
            bgAccent: 'from-purple-500/10 to-pink-500/5',
            borderHover: 'border-purple-500/40',
            description:
                'A comprehensive customer support platform with a React.js frontend, Spring Boot backend, and an integrated OpenAI-powered chatbot providing automated, intelligent user support 24/7.',
            longDesc: [
                'GPT-based chatbot with LangChain for context-aware responses',
                'Smart ticket routing and automated FAQ resolution via AI',
                'Real-time chat with WebSocket and Spring Boot backend',
                'Full authentication system with JWT and Spring Security',
                'Responsive React.js UI with live dashboard analytics',
            ],
            tech: [
                { label: 'React.js', icon: <SiReact /> },
                { label: 'Spring Boot', icon: <SiSpringboot /> },
                { label: 'OpenAI API', icon: <SiOpenai /> },
                { label: 'AWS S3', icon: <FaAws /> },
                { label: 'WebSocket', icon: <FiCpu /> },
            ],
            status: 'Live Demo',
            statusColor: 'bg-cyan-500',
        },
    ];

    return (
        <section id="projects" className="py-24 px-6 relative">
            {/* Section border */}
            <div className={`absolute top-0 left-0 w-full h-px ${darkMode
                    ? 'bg-gradient-to-r from-transparent via-pink-500/30 to-transparent'
                    : 'bg-gradient-to-r from-transparent via-purple-300 to-transparent'
                }`} />

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16" data-aos="fade-up">
                    <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${darkMode ? 'text-cyan-400' : 'text-indigo-600'
                        }`}>
                        What I've Built
                    </p>
                    <h2 className={`text-4xl md:text-5xl font-black section-title ${darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                        Featured Projects
                    </h2>
                    <p className={`mt-6 text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                        Real-world applications that demonstrate full-stack engineering, cloud deployment,
                        and AI integration capabilities.
                    </p>
                </div>

                {/* Project Cards */}
                <div className="grid lg:grid-cols-2 gap-8">
                    {projects.map((project, i) => (
                        <div
                            key={project.id}
                            data-aos={i % 2 === 0 ? 'fade-right' : 'fade-left'}
                            data-aos-delay={i * 150}
                            onMouseEnter={() => setHoveredIndex(i)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className={`relative group p-6 rounded-3xl border transition-all duration-400 overflow-hidden cursor-pointer ${darkMode
                                    ? `glass border-white/10 hover:${project.borderHover}`
                                    : 'bg-white border-gray-200 hover:border-purple-300 shadow-sm'
                                } ${hoveredIndex === i ? 'transform -translate-y-2 shadow-2xl' : ''}`}
                            style={{
                                boxShadow: hoveredIndex === i
                                    ? darkMode ? '0 25px 50px rgba(0,245,255,0.1)' : '0 25px 50px rgba(99,102,241,0.1)'
                                    : undefined,
                            }}
                        >
                            {/* Background gradient on hover */}
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${project.bgAccent} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl`}
                            />

                            <div className="relative z-10">
                                {/* Status Badge + Category */}
                                <div className="flex items-center justify-between mb-4">
                                    <span
                                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${project.categoryColor} text-white`}
                                    >
                                        {project.category}
                                    </span>
                                    <span
                                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'
                                            }`}
                                    >
                                        <span className={`w-1.5 h-1.5 rounded-full ${project.statusColor} inline-block animate-pulse`} />
                                        {project.status}
                                    </span>
                                </div>

                                {/* Icon & Title */}
                                <div className="flex items-start gap-4 mb-4">
                                    <div className={`p-3 rounded-2xl ${darkMode ? 'glass border border-white/10' : 'bg-gray-50 border border-gray-100'
                                        } ${project.iconColor}`}>
                                        {project.icon}
                                    </div>
                                    <div>
                                        <h3 className={`text-xl font-black mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                            {project.title}
                                        </h3>
                                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                            {project.subtitle}
                                        </p>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className={`text-sm leading-relaxed mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                    {project.description}
                                </p>

                                {/* Feature List */}
                                <ul className="mb-6 space-y-2">
                                    {project.longDesc.map((feat, fi) => (
                                        <li
                                            key={fi}
                                            className={`flex items-start gap-2 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                                        >
                                            <span className={`mt-0.5 w-3 h-3 rounded-full flex-shrink-0 bg-gradient-to-r ${project.categoryColor}`} />
                                            {feat}
                                        </li>
                                    ))}
                                </ul>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t.label}
                                            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${darkMode
                                                    ? 'glass border border-white/10 text-gray-300'
                                                    : 'bg-gray-100 border border-gray-200 text-gray-700'
                                                }`}
                                        >
                                            {t.icon} {t.label}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="flex gap-3">
                                    <button
                                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${project.categoryColor} text-white hover:opacity-90 transition-opacity`}
                                    >
                                        <FiExternalLink size={14} />
                                        Live Demo
                                    </button>
                                    <button
                                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-all hover:-translate-y-0.5 ${darkMode
                                                ? 'border-white/20 text-gray-300 hover:border-cyan-400/50 hover:text-cyan-400'
                                                : 'border-gray-300 text-gray-600 hover:border-indigo-400 hover:text-indigo-600'
                                            }`}
                                    >
                                        <FiGithub size={14} />
                                        View Code
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-12" data-aos="fade-up">
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold border transition-all duration-300 hover:-translate-y-1 ${darkMode
                                ? 'border-white/20 text-gray-300 hover:border-cyan-400/50 hover:text-cyan-400 glass'
                                : 'border-gray-300 text-gray-600 hover:border-indigo-400 hover:text-indigo-600 bg-white shadow-sm'
                            }`}
                    >
                        <FiGithub />
                        View All Projects on GitHub
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
