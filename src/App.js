import React, { useState, useEffect} from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './css/App.css'
import DesktopApp from './components/desktop/Desktop.jsx';
import Phone from './components/phone/Phone.jsx';

function App() {
  const [content, changeContent] = useState(<DesktopApp />);

  const handleResize = () => {
    if (window.innerWidth < 768) {
      changeContent(<Phone />);
    } else {
      changeContent(<DesktopApp />);
    }
  };

  useEffect(() => {
    // Run once on mount
    handleResize();

    // Attach listener
    window.addEventListener('resize', handleResize);

    // Clean up on unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // ✅ safe to leave [] because handleResize doesn’t depend on props/state

  return (
    <BrowserRouter>
      <div>
        <Routes>
          {/* Route for mobile version (Phone) */}
          <Route path="/*" element={content} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;