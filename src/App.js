import React, { useState, useEffect } from 'react';
import Navbar from './Navbar'
import Home from './Home'
import About from './About'
import Aside from './Aside'
import Footer from './Footer'
import SideNav from './SideNav'
import AuthForm from './AuthForm';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode);
  };
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <div>
      <SideNav /><div style={{ marginLeft: '220px', padding: '20px' }}></div>
      <Navbar/>
      <Home image="src\Screenshot (537).png" />
      <About/>
      <Aside image="src\Screenshot (537).png" />
      <Footer/>
      <AuthForm />
    </div>
  )
}

export default App