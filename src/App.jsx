import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './css/App.css';
import Desktop from './components/desktop/Desktop.jsx';
import Phone from './components/phone/Phone.jsx';

function App() {
  const [isPhone, setIsPhone] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsPhone(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={isPhone ? <Phone /> : <Desktop />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
