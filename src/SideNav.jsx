import React, { useState, useEffect } from 'react';
const SideNav = () => {
  // حالة لتحديد إذا كان الشريط الجانبي مفتوحًا أم مغلقًا
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };
  // دالة لتبديل الحالة
  const toggleSideNav = () => {
    setIsOpen(!isOpen);
  };

  // Update body class for dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);


  return (
    <div className={`sidenav ${isOpen ? 'open' : 'closed'}`}>
      <button className="toggle-btn" onClick={toggleSideNav}>
        {isOpen ? 'close' : 'open'}
      </button>
      {isOpen && (
        <>
          <h2 className="sidenav-title">Side Navbar</h2>
          <a href="/">Main</a>
          <a href="/about">About Us</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
          <button className="toggle-btn" onClick={toggleDarkMode}>Toggle Dark Mode</button>
        </>
      )}
    </div>
  );
};

export default SideNav;
