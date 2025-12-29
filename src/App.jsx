import React, {useEffect} from 'react'
import AOS from 'aos'
import Navbar from './Components/Navbar/Navbar';
import About from './Components/About/About';
import Products from './Components/Products/Products';
import Contact from './Components/Contact/Contact';
import Footer from './Components/Footer/Footer';

const App = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return (
    <div>
      <Navbar />
      <About />
      <Products />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
