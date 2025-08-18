
import React, { useEffect, useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import InteractiveBackground from '../components/effects/InteractiveBackground';
import { useTheme } from '../context/ThemeContext';
import { useApolloTracking } from "@/hooks/useApolloTracking";
import { Button } from '../components/ui/button';
import { db } from '@/lib/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
const ContactUs = () => {
    // Initialize Apollo tracking for this page
  useApolloTracking();
  const { theme } = useTheme();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    agree: false,
  });

  useEffect(() => {
    document.title = "Contact Us | Adira Enterprises";
    
    document.documentElement.classList.remove('dark');
  }, [theme]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setMessage('Please fill all required fields.');
      return;
    }
    if (!formData.agree) {
      setMessage('Please agree to the privacy policy.');
      return;
    }
    setIsSubmitting(true);
    setMessage('');
    try {
      await addDoc(collection(db, 'contactMessages'), {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        createdAt: serverTimestamp(),
        status: 'new',
        source: 'contact-us-page',
      });
      setMessage('Thanks! Your message has been sent.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '', agree: false });
    } catch (err) {
      console.error('Error sending contact message', err);
      setMessage('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`min-h-screen`}>
      <InteractiveBackground />
      <Header />
      <main className="pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1">Full Name*</label>
                    <input name="name" value={formData.name} onChange={handleChange} type="text" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="Enter your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email Address*</label>
                    <input name="email" value={formData.email} onChange={handleChange} type="email" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="Enter your email" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone Number</label>
                    <input name="phone" value={formData.phone} onChange={handleChange} type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="Enter your phone number" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Subject*</label>
                    <input name="subject" value={formData.subject} onChange={handleChange} type="text" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="Enter subject" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Message*</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500" rows={6} placeholder="Enter your message" />
                </div>
                <div className="flex items-center">
                  <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange} id="privacy" className="mr-2" />
                  <label htmlFor="privacy" className="text-sm">I agree to the privacy policy and terms of service</label>
                </div>
                {message && (
                  <p className={`text-sm ${message.startsWith('Thanks') ? 'text-green-600' : 'text-red-600'}`}>{message}</p>
                )}
                <div>
                  <Button type="submit" disabled={isSubmitting} className="w-full bg-violet-600 hover:bg-violet-700">
                    {isSubmitting ? 'Submitting...' : 'Submit Message'}
                  </Button>
                </div>
              </form>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
                <div className="space-y-3 text-gray-700">
                  <p><span className="font-medium">Email:</span> contact@bigdatarhino.com</p>
                  <p><span className="font-medium">Phone:</span> +1 (555) 123-4567</p>
                  <p><span className="font-medium">Headquarters:</span> 123 Tech Boulevard, Silicon Valley, CA 94025</p>
                </div>
              </div>
              <a href="/careers/apply" className="inline-block w-full text-center bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 rounded-md">Apply Now</a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactUs;
