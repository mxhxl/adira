import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar';
import {
  FiArrowRight,
  FiCheck,
  FiDatabase,
  FiShield,
  FiCheckCircle
} from 'react-icons/fi';
import { submitContactForm } from '../../../lib/firebase';

const Fintech = () => {
  // Set page title
  useEffect(() => {
    document.title = 'Fintech Solutions - Big Data Rhino | Innovative Financial Technology';
  }, []);
  const [showPopup, setShowPopup] = useState(false);
  const [isCallbackActive, setIsCallbackActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  // Image URLs using public links - Added fintechBrochure PDF
  const imageUrls = {
    logo: 'https://via.placeholder.com/150x50?text=BigDataRhino',
    fintechDashboard: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1415&q=80',
    mobilePayments: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    analytics: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    howItWorks: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    team: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80',
    workflow: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    fintechBrochure: '/pdf/Mainframe Application Modernization (6).pdf'
  };


  const serviceFeatures = [
    {
      icon: <FiDatabase className="w-6 h-6 text-blue-600" />,
      title: "Data Assessment",
      description: "Thorough analysis of your data landscape to identify risks and migration needs."
    },
    {
      icon: <FiShield className="w-6 h-6 text-green-600" />,
      title: "Secure Migration",
      description: "Implement robust encryption and security protocols during data transfer."
    },
    {
      icon: <FiCheckCircle className="w-6 h-6 text-purple-600" />,
      title: "Compliance Assurance",
      description: "Ensure adherence to GDPR, CCPA, HIPAA, and other regulations."
    }
  ];
  const handleOpenPopup = () => {
    setShowPopup(true);
    setIsCallbackActive(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      name: '',
      email: '',
      phone: '',
      message: ''
    };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    } else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      newErrors.name = 'Name must contain only letters and spaces';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
      isValid = false;
    } else if (!/^[0-9]+$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must contain only digits';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const scrollToForm = () => {
    const formSection = document.getElementById('request-form');
    if (formSection) {
      formSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Submit form using utility function
      await submitContactForm(formData, 'fintech');
      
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


  const downloadBrochure = () => {
    console.log('Downloading...');

    try {
      const link = document.createElement('a');
      link.href = imageUrls.fintechBrochure;
      link.download = '/pdf/Mainframe Application Modernization (6).pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      console.log('Fintech brochure download initiated');
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again or contact support@bigdatarhino.com');
    } finally {
      setTimeout(() => ('Download Brochure'), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-purple-50 to-orange-50">
      <Navbar />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-100 to-purple-100 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Innovative <br />
                <span className="text-purple-600">Fintech</span> Solutions <br />
                for Your Business
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Empower your financial operations with cutting-edge technology, ensuring efficiency, security, and scalability.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={scrollToForm}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center space-x-2"
                >
                  <span>Explore Solutions</span>
                  <FiArrowRight className="w-5 h-5" />
                </button>

              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-200 transform hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center items-center h-67 bg-gradient-to-r from-green-50 to-purple-50 rounded-lg overflow-hidden">
                  <img
                    src="/Fintech.png"
                    alt="Fintech Dashboard"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* About Big Data Rhino Section */}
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
                  { icon: "🌩️", text: "Cloud Integration" },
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

      {/* Service Features Section */}
      <section className="py-12 pt-16 bg-white"> {/* Added pt-16 for top spacing */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              Streamline Your Data Migration with <br />
              Expert Services
            </h2>
            <p className="text-xl text-gray-600">
              Our comprehensive approach ensures secure, compliant, and efficient data migration.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {serviceFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="mb-6">
                  <div className="bg-blue-100 w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center shadow-lg">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Introduction Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-50 to-orange-50 rounded-3xl mx-4 my-8 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-purple-800">
                Transform Your Financial Operations
              </h2>
              <div className="space-y-4 text-lg">
                <p className="text-gray-700">
                  Our fintech solutions are designed to help financial institutions navigate the digital transformation landscape with confidence. We combine cutting-edge technology with deep financial expertise to deliver solutions that drive growth and efficiency.
                </p>
                <p className="text-gray-700">
                  From digital banking platforms to risk management systems, our solutions are scalable, secure, and tailored to meet the unique needs of your organization.
                </p>
                <p className="text-gray-700">
                  With over a decade of experience in financial technology, we've helped hundreds of institutions modernize their operations and stay competitive in an increasingly digital world.
                </p>
              </div>

            </div>
            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-lg border-4 border-purple-200 transform hover:rotate-1 transition-transform duration-300">
                <img
                  src={imageUrls.team}
                  alt="Financial Team"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 rounded-3xl mx-4 my-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Our Fintech Solutions</h2>
            <p className="text-lg md:text-xl mt-4 text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions designed to address every aspect of modern financial services
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Digital Payments",
                description: "Secure and scalable digital payment solutions for any business",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                ),
                bgColor: 'bg-cyan-50 border-cyan-100 text-cyan-800'
              },
              {
                title: "Risk Analytics",
                description: "Advanced analytics for fraud detection and risk assessment",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                ),
                bgColor: 'bg-rose-50 border-rose-100 text-rose-800'
              },
              {
                title: "Wealth Management",
                description: "AI-driven investment and wealth management platforms",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                bgColor: 'bg-emerald-50 border-emerald-100 text-emerald-800'
              },
              {
                title: "RegTech",
                description: "Compliance solutions for financial regulations",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                bgColor: 'bg-violet-50 border-violet-100 text-violet-800'
              }
            ].map((item, index) => (
              <div key={index} className={`p-6 rounded-2xl border ${item.bgColor} hover:shadow-lg transition-shadow duration-300`}>
                <div className={`w-14 h-14 rounded-lg ${item.bgColor.replace('50', '100').replace('border-', 'bg-').replace('text-', '')} flex items-center justify-center mb-6`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 px-4 sm:px-6 lg:px-8 rounded-3xl mx-4 my-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">How Our Fintech Solutions Work</h2>
            <p className="text-lg md:text-xl mt-4 text-gray-600 max-w-3xl mx-auto">
              A simple three-step process to transform your financial services
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Assessment & Planning",
                description: "We analyze your current systems and identify areas for improvement and digital transformation.",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                ),
                bgColor: 'bg-indigo-50 border-indigo-100 text-indigo-800'
              },
              {
                title: "Solution Implementation",
                description: "Our team deploys customized fintech solutions tailored to your specific needs.",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                bgColor: 'bg-teal-50 border-teal-100 text-teal-800'
              },
              {
                title: "Ongoing Support",
                description: "We provide continuous support and updates to ensure your systems remain cutting-edge.",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                ),
                bgColor: 'bg-orange-50 border-orange-100 text-orange-800'
              }
            ].map((item, index) => (
              <div key={index} className={`group p-8 rounded-2xl border ${item.bgColor} hover:shadow-xl transition-all duration-300`}>
                <div className={`w-16 h-16 rounded-lg ${item.bgColor.replace('50', '100').replace('border-', 'bg-').replace('text-', '')} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Contact Form Section */}
      <section id="request-form" className="py-20 px-4 sm:px-6 lg:px-8 bg-purple-50 rounded-3xl mx-4 my-8 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-purple-800 mb-4">
              Get Started with Your Fintech Solution
            </h2>
            <p className="text-xl text-gray-700">
              Contact us today to explore tailored fintech services and receive a personalized consultation.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-2xl">
              <div className="p-6 sm:p-8 rounded-xl shadow-lg bg-white border-2 border-purple-200 transform hover:scale-[1.01] transition-transform">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-purple-700">Request Information</h3>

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

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name *"
                      className={`w-full p-3 sm:p-4 rounded border bg-white text-gray-900 focus:outline-none focus:ring-2 text-sm sm:text-base ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-purple-500'
                        }`}
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email Address *"
                      className={`w-full p-3 sm:p-4 rounded border bg-white text-gray-900 focus:outline-none focus:ring-2 text-sm sm:text-base ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-purple-500'
                        }`}
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Phone Number *"
                      className={`w-full p-3 sm:p-4 rounded border bg-white text-gray-900 focus:outline-none focus:ring-2 text-sm sm:text-base ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-purple-500'
                        }`}
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your fintech needs *"
                      rows={4}
                      className={`w-full p-3 sm:p-4 rounded border bg-white text-gray-900 focus:outline-none focus:ring-2 text-sm sm:text-base ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-purple-500'
                        }`}
                    />
                    {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-3 sm:py-4 rounded-lg font-semibold shadow-md transition-all text-sm sm:text-base ${isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white'
                      }`}
                  >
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

export default Fintech;