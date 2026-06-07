import Header from "./components/Header";
import Banner from "./components/Banner";
import Experience from "./components/Experience";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import { Analytics } from "@vercel/analytics/react";

export default function App() {
  return (
    <main className="min-h-screen bg-[#110720] text-white">
      <Header />
      <Banner />
      <Experience />
      <About />
      <Projects />
      <Footer />
      
      {/* Vercel Analytics diletakkan di sini */}
      <Analytics />
    </main>
  );
}