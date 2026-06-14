import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Leadership from "@/components/Leadership";
import Festivals from "@/components/Festivals";
import Kitchen from "@/components/Kitchen";
import Village from "@/components/Village";
import Values from "@/components/Values";
import Gallery from "@/components/Gallery";
import Tribute from "@/components/Tribute";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Leadership />
        <Festivals />
        <Kitchen />
        <Village />
        <Values />
        <Gallery />
        <Tribute />
      </main>
      <Footer />
    </>
  );
}
