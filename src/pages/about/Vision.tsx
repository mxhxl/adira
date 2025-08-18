import React, { useEffect } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import InteractiveBackground from '../../components/effects/InteractiveBackground';
import { useTheme } from '../../context/ThemeContext';
import { useApolloTracking } from "@/hooks/useApolloTracking";

const Vision = () => {
  useApolloTracking();
  const { theme } = useTheme();

  useEffect(() => {
    document.title = "Vision | Adira Enterprises";
    document.documentElement.classList.remove('dark');
  }, [theme]);

  return (
    <div className={`min-h-screen`}>
      <InteractiveBackground />
      <Header />
      <main className="pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold mb-8 text-center">Our Vision</h1>
          <div className="max-w-3xl mx-auto text-lg leading-8 text-gray-700">
            <p className="mb-6">
              We envision a world where organizations of every size can unlock the full value of their data to make faster, smarter, and more ethical decisions.
            </p>
            <p className="mb-6">
              By combining advanced analytics, artificial intelligence, and human-centered design, we strive to build trustworthy systems that scale sustainably and responsibly.
            </p>
            <p>
              Our mission is to help teams transform complexity into clarity—turning information into impact.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Vision;
