import { useEffect } from 'react';

export const useApolloTracking = () => {
  useEffect(() => {
    // Check if Apollo tracking is already loaded
    if (window.trackingFunctions) {
      return;
    }

    const initApollo = () => {
      const n = Math.random().toString(36).substring(7);
      const script = document.createElement("script");
      
      script.src = `https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=${n}`;
      script.async = true;
      script.defer = true;
      script.onload = function() {
        if (window.trackingFunctions) {
          window.trackingFunctions.onLoad({
            appId: "679d0d93ef079101b2b5f714"
          });
        }
      };
      
      document.head.appendChild(script);
    };

    initApollo();
  }, []);
};

// Extend Window interface for TypeScript
declare global {
  interface Window {
    trackingFunctions?: {
      onLoad: (config: { appId: string }) => void;
    };
  }
}