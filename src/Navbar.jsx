import React, { useState } from 'react';
import AuthForm from './AuthForm'; // تأكد من استيراد الـ AuthForm

const Navbar = () => {
  const [showAuthForm, setShowAuthForm] = useState(false); // حالة لعرض/إخفاء النموذج
  const menuItems = ["Sell", "Extension", "Resources", "Enterprise E-Commerce"];
  
  const handleLoginClick = () => {
    setShowAuthForm(true); // عند الضغط على login، إظهار النموذج
  };

  const handleCloseForm = () => {
    setShowAuthForm(false); // إغلاق النموذج
  };

  return (
    <div className="nav2">
      <div className="nav1"><h1>WOO</h1></div>
      <div className="nav1">
        {menuItems.map((item, index) => (
          <button key={index} className="nbot">{item}</button>
        ))}
      </div>
      <div className="nav1">
        <button className="nbot">Search</button>
        <button className="nbot" onClick={handleLoginClick}>LogIn</button> {/* زر تسجيل الدخول */}
        <button className="nbot">Get Started</button>
      </div>

      {showAuthForm && <AuthForm onClose={handleCloseForm} />} {/* إذا كانت showAuthForm صحيحة، يعرض النموذج */}
    </div>
  );
}

export default Navbar;

