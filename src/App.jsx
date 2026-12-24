import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import './css/App.css';
import Desktop from './components/desktop/Desktop.jsx';
import Phone from './components/phone/Phone.jsx';

const routeMetadata = {
  '/': {
    title: 'Kyrylo Postupalenko — Software & iOS Engineer | Portfolio',
    description: 'Kyrylo Postupalenko: software and iOS engineer building Bluetooth hardware companions (PowerBander on the App Store), AI agents, and hackathon prototypes. Open to roles and cofounder chats.',
  },
  '/projects': {
    title: 'Projects | Kyrylo Postupalenko',
    description: 'Explore software, iOS, PowerBander, AI agent, and hackathon projects by Kyrylo Postupalenko.',
  },
  '/cv': {
    title: 'CV | Kyrylo Postupalenko',
    description: 'View the CV of Kyrylo Postupalenko, software and iOS engineer.',
  },
  '/aboutme': {
    title: 'About Me | Kyrylo Postupalenko',
    description: 'Learn about Kyrylo Postupalenko, his engineering work, and the products he builds.',
  },
};

function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname.replace(/\/+$/, '') || '/';
    const metadata = routeMetadata[normalizedPath];
    if (!metadata) return;

    document.title = metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description);
  }, [pathname]);

  return null;
}

function App() {
  const [isPhone, setIsPhone] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsPhone(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <BrowserRouter>
      <RouteMetadata />
      <Routes>
        <Route path="/*" element={isPhone ? <Phone /> : <Desktop />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
