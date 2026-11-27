import Header from './components/Header/Header.jsx';
import SidePattern from './components/SidePattern/SidePattern.jsx';
import Hero from './components/Hero/Hero.jsx';
import About from './components/About/About.jsx';
import Profile from './components/Profile/Profile.jsx';
import Experience from './components/Experience/Experience.jsx';
import Credentials from './components/Credentials/Credentials.jsx';
import Testimonials from './components/Testimonials/Testimonials.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div style={{ position: 'relative'}}>
          <SidePattern />
          <About />
          <Profile />
          <Experience />
          <Credentials />
          <Testimonials />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
