import React, { useState } from 'react';
import {
    SiSpringboot, SiHibernate, SiReact, SiJavascript,
    SiHtml5, SiTailwindcss, SiDocker, SiJenkins,
    SiGit, SiOpenai, SiPostgresql, SiMysql
} from 'react-icons/si';
import { FiCloud, FiZap, FiLayers, FiMonitor } from 'react-icons/fi';
import { FaAws, FaJava, FaCss3Alt } from 'react-icons/fa';

/**
 * Skills Section
 * Categorized skill cards with icons and proficiency indicators
 */
const Skills = ({ darkMode }) => {
    const [activeTab, setActiveTab] = useState(0);

    const categories = [
        {
            id: 0,
            label: 'Java Full Stack',
            icon: <FiLayers />,
            color: 'from-orange-500 to-red-500',
            borderColor: 'border-orange-500/30',
            glowColor: 'shadow-orange-500/20',
            skills: [
                { name: 'Java (Core & Advanced)', icon: <FaJava />, level: 90, color: 'text-orange-400' },
                { name: 'Spring Boot', icon: <SiSpringboot />, level: 85, color: 'text-green-400' },
                { name: 'Hibernate / JPA', icon: <SiHibernate />, level: 80, color: 'text-yellow-400' },
                { name: 'Microservices', icon: <FiLayers />, level: 78, color: 'text-blue-400' },
                { name: 'REST APIs', icon: <FiCloud />, level: 88, color: 'text-cyan-400' },
                { name: 'SQL / PostgreSQL', icon: <SiPostgresql />, level: 82, color: 'text-sky-400' },
                { name: 'MySQL', icon: <SiMysql />, level: 80, color: 'text-blue-300' },
            ],
        },
        {
            id: 1,
            label: 'Front-End',
            icon: <FiMonitor />,
            color: 'from-cyan-500 to-blue-500',
            borderColor: 'border-cyan-500/30',
            glowColor: 'shadow-cyan-500/20',
            skills: [
                { name: 'React.js', icon: <SiReact />, level: 85, color: 'text-cyan-400' },
                { name: 'JavaScript (ES6+)', icon: <SiJavascript />, level: 88, color: 'text-yellow-400' },
                { name: 'HTML5', icon: <SiHtml5 />, level: 95, color: 'text-orange-500' },
                { name: 'CSS3', icon: <FaCss3Alt />, level: 90, color: 'text-blue-500' },
                { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 85, color: 'text-teal-400' },
            ],
        },
        {
            id: 2,
            label: 'Cloud & DevOps',
            icon: <FiCloud />,
            color: 'from-yellow-500 to-orange-500',
            borderColor: 'border-yellow-500/30',
            glowColor: 'shadow-yellow-500/20',
            skills: [
                { name: 'AWS (EC2, S3, Lambda)', icon: <FaAws />, level: 75, color: 'text-yellow-400' },
                { name: 'Docker', icon: <SiDocker />, level: 78, color: 'text-blue-400' },
                { name: 'Jenkins (CI/CD)', icon: <SiJenkins />, level: 70, color: 'text-red-400' },
                { name: 'Git / GitHub', icon: <SiGit />, level: 92, color: 'text-orange-400' },
            ],
        },
        {
            id: 3,
            label: 'Generative AI',
            icon: <FiZap />,
            color: 'from-purple-500 to-pink-500',
            borderColor: 'border-purple-500/30',
            glowColor: 'shadow-purple-500/20',
            skills: [
                { name: 'OpenAI API Integration', icon: <SiOpenai />, level: 80, color: 'text-green-400' },
                { name: 'LangChain', icon: <FiZap />, level: 72, color: 'text-yellow-400' },
                { name: 'Prompt Engineering', icon: <FiZap />, level: 85, color: 'text-purple-400' },
                { name: 'AI-Powered Web Apps', icon: <FiZap />, level: 75, color: 'text-pink-400' },
            ],
        },
    ];

    const activeCategory = categories[activeTab];

    return (
        <section id="skills" className="py-24 px-6 relative">
            {/* Section border */}
            <div className={`absolute top-0 left-0 w-full h-px ${darkMode
                    ? 'bg-gradient-to-r from-transparent via-purple-500/30 to-transparent'
                    : 'bg-gradient-to-r from-transparent via-indigo-300 to-transparent'
                }`} />

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12" data-aos="fade-up">
                    <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${darkMode ? 'text-cyan-400' : 'text-indigo-600'
                        }`}>
                        What I Work With
                    </p>
                    <h2 className={`text-4xl md:text-5xl font-black section-title ${darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                        Core Technical Skills
                    </h2>
                </div>

                {/* Category Tabs */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="100"
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${activeTab === cat.id
                                    ? `bg-gradient-to-r ${cat.color} text-white shadow-lg`
                                    : darkMode
                                        ? 'glass border border-white/10 text-gray-300 hover:border-cyan-500/30 hover:text-cyan-400'
                                        : 'bg-white border border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-600 shadow-sm'
                                }`}
                        >
                            <span className="text-base">{cat.icon}</span>
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 gap-6" data-aos="fade-up" data-aos-delay="200">
                    {activeCategory.skills.map((skill, i) => (
                        <div
                            key={skill.name}
                            className={`p-5 rounded-2xl card-hover ${darkMode
                                    ? `glass border ${activeCategory.borderColor} hover:shadow-xl ${activeCategory.glowColor}`
                                    : 'bg-white border border-gray-200 hover:border-indigo-300 shadow-sm hover:shadow-md'
                                }`}
                        >
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <span className={`text-2xl ${skill.color}`}>{skill.icon}</span>
                                    <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                                        {skill.name}
                                    </span>
                                </div>
                                <span className={`text-sm font-bold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {skill.level}%
                                </span>
                            </div>

                            {/* Skill Bar */}
                            <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? 'bg-white/10' : 'bg-gray-100'
                                }`}>
                                <div
                                    className={`h-full rounded-full bg-gradient-to-r ${activeCategory.color} transition-all duration-700 ease-out`}
                                    style={{ width: `${skill.level}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional tech pills */}
                <div data-aos="fade-up" data-aos-delay="300" className="mt-12 text-center">
                    <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Also familiar with:
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                        {['Maven', 'Gradle', 'JUnit', 'Swagger / OpenAPI', 'Redis', 'Kafka', 'MongoDB', 'Linux', 'Postman', 'IntelliJ IDEA', 'VS Code'].map((tech) => (
                            <span
                                key={tech}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:scale-105 cursor-default ${darkMode
                                        ? 'glass border border-white/10 text-gray-300'
                                        : 'bg-gray-100 border border-gray-200 text-gray-600'
                                    }`}
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
