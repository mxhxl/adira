import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { useApolloTracking } from "@/hooks/useApolloTracking";

createRoot(document.getElementById("root")!).render(<App />);
  // Initialize Apollo tracking for this page
  useApolloTracking();
