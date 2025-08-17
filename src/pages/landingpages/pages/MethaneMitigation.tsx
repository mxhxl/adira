import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    FiZap,
    FiArrowRight,
    FiCheck,
    FiDownload,
    FiPlay,
    FiBarChart2,
    FiShield,
    FiTrendingDown,
    FiDatabase,
    FiGlobe,
    FiX
} from 'react-icons/fi';
import {
    FaSatellite,
    FaChartLine,
    FaClipboardCheck,
    FaSearch,
    FaClipboardList,
    FaShieldAlt,
    FaCheckCircle
} from 'react-icons/fa';
import { submitContactForm } from '../../../lib/firebase';
import { toast } from 'sonner';
import Navbar from '../components/navbar';

const MethaneMitigation = () => {
    // Set page title
    useEffect(() => {
        document.title = 'Methane Mitigation Solutions - Big Data Rhino | Environmental Sustainability';
    }, []);
    const [showPopup, setShowPopup] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showVideo, setShowVideo] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const [errors, setErrors] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    // Image URLs
    const imageUrls = {
        logo: 'https://via.placeholder.com/150x50?text=Your+Logo',
        banner: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        videoThumbnail: 'https://images.unsplash.com/photo-1574717024453-354a7d62faf0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        mitigation: 'https://images.unsplash.com/photo-1610563166150-b34df4f3bcd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1376&q=80',
        workflow: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1415&q=80',
    };

    // Define methaneMitigation object
    const methaneMitigation = {
        title: 'Methane Mitigation',
        icon: <FaSatellite className="text-4xl text-yellow-500" />,
        highlights: [
            'Real-time emission tracking',
            'Automated leak detection',
            'Advanced sensor networks',
            'Satellite data integration',
            'Leak repair prioritization',
            'Operational optimization',
        ],
        image: imageUrls.mitigation,
    };




    const processSteps = [
        {
            title: 'Initial Assessment',
            description: 'We conduct a comprehensive analysis of your current methane emissions using advanced detection technologies.',
            icon: <FaChartLine className="text-3xl text-yellow-500" />,
        },
        {
            title: 'Solution Deployment',
            description: 'Our team implements tailored monitoring systems and reduction strategies specific to your operations.',
            icon: <FiBarChart2 className="text-3xl text-yellow-500" />,
        },
        {
            title: 'Continuous Optimization',
            description: 'Ongoing data analysis and system adjustments ensure maximum efficiency and compliance.',
            icon: <FiShield className="text-3xl text-yellow-500" />,
        },
    ];

    const handleOpenPopup = () => setShowPopup(true);
    const handleClosePopup = () => setShowPopup(false);
    const handleVideoOpen = () => setShowVideo(true);
    const handleVideoClose = () => setShowVideo(false);

    const validateForm = () => {
        const newErrors = {
            name: '',
            email: '',
            phone: '',
            message: ''
        };

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
            newErrors.name = 'Name must contain only letters and spaces';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^[0-9]+$/.test(formData.phone)) {
            newErrors.phone = 'Phone number must contain only digits';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        }

        setErrors(newErrors);
        return Object.values(newErrors).every(error => error === '');
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            // Submit form using utility function
            await submitContactForm(formData, 'methane-mitigation');

            // Show success message
            setShowSuccess(true);

            // Reset form
            setFormData({
                name: '',
                email: '',
                phone: '',
                message: ''
            });

            // Hide success message after 5 seconds
            setTimeout(() => setShowSuccess(false), 5000);

        } catch (error) {
            console.error('Form submission error:', error);
            alert(error instanceof Error ? error.message : 'Failed to submit form. Please try again or contact support@bigdatarhino.com');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Brochure download handler
    const handleDownloadBrochure = () => {
        toast.success('Brochure download started!');
    };

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-green-50 via-blue-50 to-teal-50 py-20 lg:py-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                                Advanced <span className="text-transparent bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text">Methane</span>
                                <br />
                                <span className="text-transparent bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text">Mitigation</span> Solutions
                            </h1>
                            <p className="text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
                                Reduce emissions with cutting-edge detection and capture technologies, ensuring regulatory compliance and environmental stewardship.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 inline-flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
                                >
                                    <span>Explore Solutions</span>
                                    <FiArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="bg-gradient-to-br from-white to-green-50 rounded-2xl shadow-2xl p-8 border border-green-200 transform hover:scale-105 transition-all duration-300">
                                <div className="flex justify-center items-center bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-4">
                                    <img
                                        src="/Methane Mitigation.png"
                                        alt="Methane mitigation technology"
                                        className="max-w-full h-auto object-contain"
                                    />
                                </div>
                            </div>
                            {/* Floating Elements */}
                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-100 rounded-full opacity-20 animate-pulse"></div>
                            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-teal-100 rounded-full opacity-20 animate-pulse delay-1000"></div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-white pt-16"> {/* Added pt-16 for top spacing */}
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-extrabold tracking-tight text-black">About Big Data Rhino</h2>
                        <p className="text-lg mt-3 text-black">
                            Transforming Complex Data into Strategic Solutions with AI, Analytics, and Veteran Precision
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-12 items-center">
                        <div>
                            <p className="text-lg text-black mb-4 leading-relaxed">
                                Founded in February 2022 by Patrick Parks, a Reconnaissance Marine veteran, Big Data Rhino fuses military discipline with advanced data science. We deliver clarity, speed, and actionable intelligence to businesses through precision analytics.
                            </p>
                            <p className="text-lg text-black leading-relaxed">
                                From a veteran-owned startup to an industry ally, our journey is about trust, transformation, and excellence.
                            </p>
                        </div>
                        <div className="relative rounded-3xl overflow-hidden shadow-xl ring-1 ring-purple-200">
                            <img
                                src="/ABOUT.png"
                                alt="Big Data Rhino team analyzing data"
                                className="w-full h-auto rounded-lg"
                            />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-16">
                        {/* Our Approach */}
                        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 shadow-xl border border-green-200">
                            <h3 className="text-xl font-bold mb-3 text-green-800">Our Approach</h3>
                            <ul className="space-y-2 text-black">
                                <li className="flex items-start">
                                    <span className="text-green-700 mr-3" aria-hidden="true">🛡</span> Military-grade data precision
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-700 mr-3" aria-hidden="true">🧠</span> AI + Machine Learning expertise
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-700 mr-3" aria-hidden="true">🌐</span> Deep industry knowledge
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-700 mr-3" aria-hidden="true">📈</span> Real-time actionable insights
                                </li>
                            </ul>
                        </div>

                        {/* Our Capabilities */}
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 shadow-xl border border-purple-200">
                            <h3 className="text-xl font-bold mb-3 text-purple-800">Our Capabilities</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {[
                                    { icon: "🤖", text: "AI Solutions" },
                                    { icon: "📊", text: "Data Visualization" },
                                    { icon: "🔮", text: "Predictive Analytics" },
                                    { icon: "🌩️@", text: "Cloud Integration" },
                                    { icon: "🔌", text: "API Engineering" },
                                    { icon: "🛡️", text: "Security Compliance" },
                                ].map((item, index) => (
                                    <div key={index} className="flex items-center space-x-2 p-3 bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-300">
                                        <span className="text-2xl mr-2" aria-hidden="true">{item.icon}</span>
                                        <span className="text-black">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Industry Impact */}
                        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4 shadow-xl border border-orange-200">
                            <h3 className="text-xl font-bold mb-3 text-orange-800">Industry Impact</h3>
                            {[
                                {
                                    industry: "Energy Sector",
                                    description: "Cutting emissions with smarter data workflows",
                                    stat: "↑ 30% Efficiency",
                                },
                                {
                                    industry: "Healthcare",
                                    description: "Predictive insights for proactive care",
                                    stat: "Improved Diagnostics",
                                },
                                {
                                    industry: "Government",
                                    description: "DVBE-certified data protection & intelligence",
                                    stat: "Trusted Compliance",
                                },
                            ].map((item, index) => (
                                <div key={index} className="mb-3">
                                    <h4 className="font-semibold text-lg text-black">{item.industry}</h4>
                                    <p className="text-sm text-black">{item.description}</p>
                                    <p className="text-orange-700 font-medium">{item.stat}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Team Culture */}
                    <div className="bg-gradient-to-r from-green-100 to-purple-100 p-6 rounded-2xl shadow-xl border mb-12">
                        <h3 className="text-xl font-bold mb-4 text-center text-purple-800">Our Team Culture</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <p className="text-black mb-3">
                                    We combine elite talent, discipline, and innovation:
                                </p>
                                <ul className="space-y-1 text-black">
                                    <li className="flex items-start">
                                        <span className="text-green-700 mr-2" aria-hidden="true">✔</span> PhD-level data scientists
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-green-700 mr-2" aria-hidden="true">✔</span> Military veterans with discipline
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-green-700 mr-2" aria-hidden="true">✔</span> Industry domain experts
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-green-700 mr-2" aria-hidden="true">✔</span> Creative problem-solvers
                                    </li>
                                </ul>
                            </div>
                            <div className="relative text-center bg-gradient-to-r from-white to-purple-50 p-4 rounded-lg shadow-lg">
                                <div className="absolute top-0 left-0 h-full w-1 rounded-4-lg bg-gradient-to-b from-purple-500 via-purple-400 to-purple-300"></div>
                                <blockquote className="text-gray-700 italic">
                                    "The best solutions emerge when unique perspectives merge with deep technical understanding."
                                </blockquote>
                                <p className="mt-3 text-sm text-gray-600 italic">
                                    We value learning, collaboration, and long-term vision.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* Methane Mitigation Solutions Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-blue-50">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-gray-800 tracking-tight">
                            Methane Mitigation Solutions
                        </h2>
                        <p className="text-lg md:text-xl text-blue-600 max-w-3xl mx-auto">
                            Comprehensive services to detect, measure, and mitigate methane emissions with cutting-edge technology.
                        </p>
                    </div>

                    <div className="bg-violet-500 rounded-2xl shadow-lg p-8 md:p-10 border border-blue-100 transition-all duration-300">
                        <div className="flex flex-col items-center md:items-start gap-6">
                            <div className="flex items-center gap-4">

                                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Methane Mitigation Services</h3>
                            </div>

                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                {methaneMitigation.highlights.map((highlight, index) => (
                                    <li key={index} className="flex items-start gap-3 p-4 rounded-lg bg-white">
                                        <div className="mt-1 flex-shrink-0">
                                            <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center">
                                                <FiCheck className="text-blue-600 text-sm" />
                                            </div>
                                        </div>
                                        <span className="text-base text-gray-700">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-transparent">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-teal-900">Our Proven Process</h2>
                        <p className="text-xl text-teal-700 max-w-3xl mx-auto">A systematic approach to effective methane management</p>
                    </div>

                    <div className="relative">
                        <div className="hidden lg:block absolute left-1/2 top-0 h-full w-0.5 bg-teal-200 transform -translate-x-1/2"></div>

                        <div className="space-y-16 lg:space-y-0">
                            {[
                                {
                                    title: 'Initial Assessment',
                                    description: 'We conduct a comprehensive analysis of your current methane emissions using advanced detection technologies.',
                                    icon: <FaChartLine className="text-3xl text-yellow-500" />,
                                },
                                {
                                    title: 'Solution Deployment',
                                    description: 'Our team implements tailored monitoring systems and reduction strategies specific to your operations.',
                                    icon: <FiBarChart2 className="text-3xl text-yellow-500" />,
                                },
                                {
                                    title: 'Continuous Optimization',
                                    description: 'Ongoing data analysis and system adjustments ensure maximum efficiency and compliance.',
                                    icon: <FiShield className="text-3xl text-yellow-500" />,
                                },
                            ].map((step, index) => (
                                <div
                                    key={index}
                                    className={`relative lg:flex items-center gap-12 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                                >
                                    <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:anting' : 'lg:pl-12'}`}>
                                        <div
                                            className={`p-8 rounded-2xl shadow-lg border border-teal-200 hover:shadow-xl transition-shadow ${index === 0 ? 'bg-teal-100' : index === 1 ? 'bg-green-100' : 'bg-purple-100'
                                                }`}
                                        >
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="p-3 rounded-full bg-teal-500/10">{step.icon}</div>
                                                <h3 className="text-xl font-bold text-teal-900">{step.title}</h3>
                                            </div>
                                            <p className="text-teal-700">{step.description}</p>
                                        </div>
                                    </div>
                                    <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2 w-16 h-16 rounded-full bg-teal-500 text-white items-center justify-center text-2xl font-bold z-10">
                                        {index + 1}
                                    </div>
                                    <div className="lg:w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            {/* Contact Form Section */}
            <section id="contact-form" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-teal-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                            Get Started with Your <span className="text-transparent bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text">Methane Mitigation</span> Solution
                        </h2>
                        <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                            Contact us today to explore tailored methane reduction services and receive a personalized consultation.
                        </p>
                    </div>

                    <div className="flex justify-center">
                        <div className="w-full max-w-3xl">
                            <div className="p-10 rounded-3xl shadow-2xl bg-white border border-green-200 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1">
                                <h3 className="text-3xl lg:text-4xl font-bold mb-8 text-center">
                                    <span className="text-transparent bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text">Request Information</span>
                                </h3>

                                {/* Success Message */}
                                {showSuccess && (
                                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                                        <div className="flex items-center">
                                            <FiCheck className="w-5 h-5 text-green-600 mr-2" />
                                            <p className="text-green-800 font-semibold">Thank you! Your request has been submitted successfully.</p>
                                        </div>
                                        <p className="text-green-700 text-sm mt-1">We'll get back to you within 24 hours.</p>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        <div>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Your Name *"
                                                className={`w-full p-4 rounded-xl border bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:bg-white transition-all duration-200 ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                                                    }`}
                                            />
                                            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                        </div>

                                        <div>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="Email Address *"
                                                className={`w-full p-4 rounded-xl border bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:bg-white transition-all duration-200 ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                                                    }`}
                                            />
                                            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                        </div>
                                    </div>

                                    <div>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Phone Number *"
                                            className={`w-full p-4 rounded-xl border bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:bg-white transition-all duration-200 ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                                                }`}
                                        />
                                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                                    </div>

                                    <div>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell us about your methane mitigation needs *"
                                            rows={5}
                                            className={`w-full p-4 rounded-xl border bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:bg-white transition-all duration-200 resize-none ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                                                }`}
                                        />
                                        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className={`w-full py-4 rounded-xl font-semibold text-lg shadow-lg transition-all duration-300 transform ${isSubmitting
                                                ? 'bg-gray-400 cursor-not-allowed'
                                                : 'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white hover:shadow-xl hover:scale-105'
                                            }`}
                                    >
                                        {isSubmitting ? (
                                            <div className="flex items-center justify-center space-x-2">
                                                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                                                <span>Submitting...</span>
                                            </div>
                                        ) : (
                                            'Request Consultation'
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Video Modal */}
            {showVideo && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-75 p-4">
                    <div className="relative w-full max-w-4xl">
                        <button
                            onClick={handleVideoClose}
                            className="absolute -top-12 right-0 text-white text-2xl hover:opacity-70 transition-opacity z-10"
                            aria-label="Close video modal"
                        >
                            <FiX className="w-8 h-8" />
                        </button>
                        <div className="aspect-video bg-black rounded-xl overflow-hidden">
                            <div className="w-full h-full flex items-center justify-center">
                                <div className="text-white text-xl">Video Player Placeholder</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Demo Request Popup */}
            {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 p-4">
                    <div className="relative w-full max-w-md p-8 rounded-2xl shadow-2xl bg-white border border-gray-200">
                        <button
                            onClick={handleClosePopup}
                            className="absolute top-4 right-4 text-2xl hover:opacity-70 transition-opacity text-gray-600"
                            aria-label="Close demo request popup"
                        >
                            <FiX />
                        </button>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 rounded-full bg-yellow-500/10">
                                <FiDownload className="w-6 h-6 text-yellow-500" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">Schedule a Consultation</h3>
                        </div>

                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="popup-name" className="block mb-2 font-medium text-gray-600">Full Name*</label>
                                <input
                                    type="text"
                                    id="popup-name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="popup-email" className="block mb-2 font-medium text-gray-600">Email*</label>
                                <input
                                    type="email"
                                    id="popup-email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="popup-phone" className="block mb-2 font-medium text-gray-600">Phone*</label>
                                <input
                                    type="tel"
                                    id="popup-phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                    required
                                />
                            </div>



                            <button
                                type="submit"
                                className="w-full px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg text-lg transition-colors"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Scheduling...' : 'Schedule Now'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MethaneMitigation;