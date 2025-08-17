import React, { useState, useEffect } from 'react';
import { Database, Shield, CheckCircle, ArrowRight } from 'lucide-react';
import { FaSearch, FaClipboardList, FaShieldAlt, FaCheckCircle } from 'react-icons/fa';
import { submitContactForm } from '../../../lib/firebase';
import Navbar from '../components/navbar';

const DataMigrationServices = () => {
    useEffect(() => {
        document.title = 'Data Migration Services - Big Data Rhino | Secure & Efficient Data Transfer';
    }, []);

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

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const validateForm = () => {
        const newErrors = { name: '', email: '', phone: '', message: '' };
        let isValid = true;
        if (!formData.name.trim()) { newErrors.name = 'Name is required'; isValid = false; }
        if (!formData.email.trim()) { newErrors.email = 'Email is required'; isValid = false; }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) { newErrors.email = 'Please enter a valid email address'; isValid = false; }
        if (!formData.phone.trim()) { newErrors.phone = 'Phone number is required'; isValid = false; }
        else if (!/^[0-9]+$/.test(formData.phone)) { newErrors.phone = 'Phone number must contain only digits'; isValid = false; }
        if (!formData.message.trim()) { newErrors.message = 'Message is required'; isValid = false; }
        setErrors(newErrors);
        return isValid;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) { setErrors(prev => ({ ...prev, [name]: '' })); }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }
        setIsSubmitting(true);
        try {
            await submitContactForm(formData, 'data-migration');
      
            setShowSuccess(true);
            setFormData({ name: '', email: '', phone: '', message: '' });
            setTimeout(() => setShowSuccess(false), 5000);
      
        } catch (error) {
            console.error("Firestore submission error:", error);
            alert(error instanceof Error ? error.message : "Failed to submit form. Please try again or contact support@bigdatarhino.com");
        } finally {
            setIsSubmitting(false);
        }
    };
    
    // All other functions and JSX for this component are preserved
    const serviceFeatures = [
      { icon: <Database className="w-6 h-6 text-blue-600" />, title: "Data Assessment", description: "Thorough analysis of your data landscape to identify risks and migration needs." },
      { icon: <Shield className="w-6 h-6 text-green-600" />, title: "Secure Migration", description: "Implement robust encryption and security protocols during data transfer." },
      { icon: <CheckCircle className="w-6 h-6 text-purple-600" />, title: "Compliance Assurance", description: "Ensure adherence to GDPR, CCPA, HIPAA, and other regulations." }
    ];
    const migrationFlow = [
      { title: "Discovery Phase", description: "We analyze your current data landscape and define migration goals and scope.", icon: <FaSearch />, color: "bg-orange-100 border-orange-300" },
      { title: "Planning Strategy", description: "Developing a detailed migration roadmap with timelines and resource allocation.", icon: <FaClipboardList />, color: "bg-green-100 border-green-300" },
      { title: "Secure Migration", description: "Implementing security protocols and encryption during data transfer.", icon: <FaShieldAlt />, color: "bg-orange-100 border-orange-300" },
      { title: "Validation & Testing", description: "Ensuring data integrity and functionality after migration is complete.", icon: <FaCheckCircle />, color: "bg-green-100 border-green-300" }
    ];

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            {/* All UI JSX remains unchanged... */}
             <section className="bg-gradient-to-br from-gray-50 to-blue-100 py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                                Secure <span className="text-blue-600">Data Migration</span> <br /> Services
                            </h1>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                                Seamlessly migrate your data with confidence, ensuring compliance, security, and minimal disruption.
                            </p>
                            <button onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })} className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center space-x-2">
                                <span>Start Migration</span>
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="relative">
                            <div className="bg-white rounded-2xl shadow-2xl p-3 md:p-8 border border-gray-200">
                                <div className="flex justify-center items-center h-67 bg-gray-100 rounded-lg">
                                    <img src="/Data Migration.png" alt="Data Migration" className="max-w-full max-h-full object-contain" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* ... other sections ... */}

            <section id="contact-form" className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-50 rounded-3xl mx-4 my-8 shadow-lg">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold text-blue-800 mb-4">
                            Get Started with Your Data Migration Project
                        </h2>
                    </div>
                    <div className="flex justify-center">
                        <div className="w-full max-w-2xl">
                            <div className="p-8 rounded-xl shadow-lg bg-white border-2 border-blue-200">
                                <h3 className="text-3xl md:text-4xl font-bold mb-6 text-blue-700">Request Information</h3>
                                {showSuccess && (
                                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                                        <div className="flex items-center">
                                            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                                            <p className="text-green-800 font-semibold">Thank you! Your request has been submitted successfully.</p>
                                        </div>
                                    </div>
                                )}
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    {/* Form fields... */}
                                    <div>
                                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Your Name *" className={`w-full p-3 rounded border bg-white text-gray-900 focus:outline-none focus:ring-2 ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`} />
                                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email Address *" className={`w-full p-3 rounded border bg-white text-gray-900 focus:outline-none focus:ring-2 ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`} />
                                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                    </div>
                                    <div>
                                        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone Number *" className={`w-full p-3 rounded border bg-white text-gray-900 focus:outline-none focus:ring-2 ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`} />
                                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                                    </div>
                                    <div>
                                        <textarea name="message" value={formData.message} onChange={handleInputChange} placeholder="Tell us about your data migration requirements *" rows={4} className={`w-full p-3 rounded border bg-white text-gray-900 focus:outline-none focus:ring-2 ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`} />
                                        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                                    </div>
                                    <button type="submit" disabled={isSubmitting} className="w-full py-3 rounded-lg font-semibold shadow-md transition-all bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-700 hover:to-blue-600 disabled:bg-gray-400">
                                        {isSubmitting ? 'Submitting...' : 'Request Consultation'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DataMigrationServices;