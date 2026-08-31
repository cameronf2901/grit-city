import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Drop from './components/Drop.jsx';
import BrandSection from './components/BrandSection.jsx';
import Manifesto from './components/Manifesto.jsx';
import Signup from './components/Signup.jsx';
import Footer from './components/Footer.jsx';
import ScrollReveal from './components/ScrollReveal.jsx';

function App() {
  return (
    <>
      <ScrollReveal />

      <Navbar />

      <main>
        <Hero />
        <Drop />
        <BrandSection />
        <Manifesto />
        <Signup />
      </main>

      <Footer />
    </>
  );
}

export default App;