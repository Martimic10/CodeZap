import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import AuthPage from '../components/AuthPage';

const LandingPage = ({ onAuthSuccess }) => {
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate();

  const openAuth = () => setShowAuth(true);
  const closeAuth = () => setShowAuth(false);

  const handleAuthComplete = () => {
    closeAuth();
    onAuthSuccess();
    // Redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-dark-bg">
      <Navbar onAuthClick={openAuth} />
      <Hero onAuthClick={openAuth} />
      <Features />
      <HowItWorks onAuthClick={openAuth} />
      <Pricing onAuthClick={openAuth} />
      <Testimonials />
      <Footer />

      {showAuth && (
        <AuthPage
          onClose={closeAuth}
          onAuthSuccess={handleAuthComplete}
        />
      )}
    </div>
  );
};

export default LandingPage;
