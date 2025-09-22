import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Challenges from './components/Challenges/Challenges';
import Future from './components/Future/Future';
import Platform from './components/Platform/Platform';
import Cta from './components/Cta/Cta';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Challenges />
        <Future />
        <Platform />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

export default App;