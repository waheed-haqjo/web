import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Treatments from "./components/Treatments";
import WhyUs from "./components/WhyUs";
import Doctors from "./components/Doctors";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Stats from "./components/Stats";
import Booking from "./components/Booking";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Treatments />
        <WhyUs />
        <Doctors />
        <Gallery />
        <Testimonials />
        <Stats />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
