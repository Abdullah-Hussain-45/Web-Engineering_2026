import AppNavbar from './components/AppNavbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <AppNavbar />
      <main>
        <Hero />
        <Features />
      </main>
      <Footer />
    </>
  );
}