import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import WelcomeSection from './components/WelcomeSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import BackToTopButton from './components/BackToTopButton.jsx';

function App() {
  useEffect(() => {
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const updateTheme = () => {
      document.documentElement.setAttribute('data-bs-theme', colorScheme.matches ? 'dark' : 'light');
    };

    updateTheme();
    colorScheme.addEventListener('change', updateTheme);

    return () => colorScheme.removeEventListener('change', updateTheme);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <WelcomeSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTopButton />
    </>
  );
}

export default App;
