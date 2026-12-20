import Nav from './components/Nav';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Collage from './components/Collage';
import ToolStrip from './components/ToolStrip';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Work from './components/Work';
import Vision from './components/Vision';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PalettePicker from './components/PalettePicker';
import { SHOW_PALETTE_PICKER } from './data/palettes';

function App() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Collage />
        <ToolStrip />
        <Skills />
        <Experience />
        <Work />
        <Vision />
        <Contact />
      </main>
      <Footer />
      {SHOW_PALETTE_PICKER && <PalettePicker />}
    </div>
  );
}

export default App;
