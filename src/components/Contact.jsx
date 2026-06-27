import React, { useState } from 'react';
import {
    FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle
} from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';

/**
 * Contact Section
 * Contact form + info cards + social links
 */
const Contact = ({ darkMode }) => {
    const [formData, setFormData] = useState({
        name: '', email: '', subject: '', message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate a submission delay
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1500);
    };

    const contactInfo = [
        {
            icon: <FiMail size={20} />,
            label: 'Email',
            value: 'chaitanyadahatonde9@gmail.com',
            href: 'mailto:chaitanyadahatonde9@gmail.com',
            color: 'text-cyan-400',
        },
        {
            icon: <FiPhone size={20} />,
            label: 'Mobile',
            value: '+91 9011643855',
            href: 'tel:+919011643855',
            color: 'text-purple-400',
        },
        {
            icon: <FiMapPin size={20} />,
            label: 'Location',
            value: 'Pune, Maharashtra, India',
            href: null,
            color: 'text-pink-400',
        },
    ];

    const socialLinks = [
        {
            icon: <FaLinkedin size={20} />,
            label: 'LinkedIn',
            href: 'https://linkedin.com/in/chaitanya-dahatonde-java0032',
            color: 'hover:text-blue-400 hover:border-blue-400/50',
        },
        {
            icon: <SiGithub size={20} />,
            label: 'GitHub',
            href: 'https://github.com/chaitanyadahatonde03-debug/ChaitanyaDahatonde',
            color: 'hover:text-white hover:border-white/50',
        },
    ];

    return (
        <section id="contact" className="py-24 px-6 relative">
            {/* Section border */}
            <div className={`absolute top-0 left-0 w-full h-px ${darkMode
                ? 'bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent'
                : 'bg-gradient-to-r from-transparent via-indigo-300 to-transparent'
                }`} />

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16" data-aos="fade-up">
                    <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${darkMode ? 'text-cyan-400' : 'text-indigo-600'
                        }`}>
                        Let's Work Together
                    </p>
                    <h2 className={`text-4xl md:text-5xl font-black section-title ${darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                        Get In Touch
                    </h2>
                    <p className={`mt-6 text-lg max-w-xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Have an exciting project, a collaboration idea, or just want to say hi?
                        My inbox is always open!
                    </p>
                </div>

                <div className="grid lg:grid-cols-5 gap-10">
                    {/* Left: Contact Info */}
                    <div className="lg:col-span-2 space-y-6" data-aos="fade-right">
                        {/* Contact Cards */}
                        {contactInfo.map((info, i) => (
                            <div
                                key={info.label}
                                data-aos="fade-right"
                                data-aos-delay={i * 100}
                                className={`p-5 rounded-2xl flex items-start gap-4 card-hover ${darkMode
                                    ? 'glass border border-white/10 hover:border-cyan-500/30'
                                    : 'bg-white border border-gray-200 shadow-sm hover:border-indigo-300'
                                    }`}
                            >
                                <div className={`p-3 rounded-xl ${darkMode ? 'glass border border-white/10' : 'bg-gray-50 border border-gray-100'
                                    } ${info.color}`}>
                                    {info.icon}
                                </div>
                                <div>
                                    <p className={`text-xs font-semibold uppercase tracking-wide mb-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'
                                        }`}>
                                        {info.label}
                                    </p>
                                    {info.href ? (
                                        <a
                                            href={info.href}
                                            className={`font-semibold hover:underline transition-colors ${darkMode ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-800 hover:text-indigo-600'
                                                }`}
                                        >
                                            {info.value}
                                        </a>
                                    ) : (
                                        <span className={`font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                                            {info.value}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* Social Links */}
                        <div
                            data-aos="fade-right"
                            data-aos-delay="300"
                            className={`p-5 rounded-2xl ${darkMode ? 'glass border border-white/10' : 'bg-white border border-gray-200 shadow-sm'
                                }`}
                        >
                            <p className={`text-sm font-semibold mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                Follow me on:
                            </p>
                            <div className="flex gap-3">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={social.label}
                                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-sm transition-all duration-300 hover:-translate-y-1 ${darkMode
                                            ? `glass border-white/10 text-gray-400 ${social.color}`
                                            : 'bg-gray-50 border-gray-200 text-gray-600 hover:text-indigo-600 hover:border-indigo-300'
                                            }`}
                                    >
                                        {social.icon}
                                        {social.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div className="lg:col-span-3" data-aos="fade-left">
                        {submitted ? (
                            <div className={`h-full min-h-64 rounded-3xl flex flex-col items-center justify-center text-center p-10 ${darkMode ? 'glass border border-green-500/30' : 'bg-white border border-green-200 shadow-sm'
                                }`}>
                                <FiCheckCircle size={50} className="text-green-400 mb-4" />
                                <h3 className={`text-2xl font-black mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                    Message Sent! 🎉
                                </h3>
                                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    Thanks for reaching out, Chaitanya will get back to you soon.
                                </p>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className={`p-8 rounded-3xl ${darkMode
                                    ? 'glass border border-white/10'
                                    : 'bg-white border border-gray-200 shadow-sm'
                                    }`}
                            >
                                <div className="grid md:grid-cols-2 gap-5 mb-5">
                                    {/* Name */}
                                    <div>
                                        <label className={`block text-sm font-semibold mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                                            }`}>
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Your full name"
                                            className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 ${darkMode
                                                ? 'glass border border-white/10 text-white placeholder-gray-500 focus:border-cyan-500/50'
                                                : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-400'
                                                }`}
                                        />
                                    </div>
                                    {/* Email */}
                                    <div>
                                        <label className={`block text-sm font-semibold mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                                            }`}>
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="your@email.com"
                                            className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 ${darkMode
                                                ? 'glass border border-white/10 text-white placeholder-gray-500 focus:border-cyan-500/50'
                                                : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-400'
                                                }`}
                                        />
                                    </div>
                                </div>

                                {/* Subject */}
                                <div className="mb-5">
                                    <label className={`block text-sm font-semibold mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                                        }`}>
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        name="subject"
                                        required
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="What's this about?"
                                        className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 ${darkMode
                                            ? 'glass border border-white/10 text-white placeholder-gray-500 focus:border-cyan-500/50'
                                            : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-400'
                                            }`}
                                    />
                                </div>

                                {/* Message */}
                                <div className="mb-6">
                                    <label className={`block text-sm font-semibold mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                                        }`}>
                                        Message *
                                    </label>
                                    <textarea
                                        name="message"
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell me about your project or idea..."
                                        className={`w-full px-4 py-3 rounded-xl text-sm outline-none resize-none transition-all duration-200 ${darkMode
                                            ? 'glass border border-white/10 text-white placeholder-gray-500 focus:border-cyan-500/50'
                                            : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-400'
                                            }`}
                                    />
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full btn-primary py-3.5 rounded-xl font-bold text-white flex items-center justify-center gap-2 disabled:opacity-70"
                                >
                                    {loading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            <span>Sending...</span>
                                        </>
                                    ) : (
                                        <>
                                            <FiSend size={16} />
                                            <span>Send Message</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
