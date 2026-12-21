import Hero from '../components/Hero';
import Collage from '../components/Collage';
import ToolStrip from '../components/ToolStrip';
import Work from '../components/Work';
import Vision from '../components/Vision';
import CallToAction from '../components/CallToAction';

// A short tour: who I am, a taste of the work, what I believe, and how to reach me.
const Home = () => (
  <>
    <Hero />
    <Collage />
    <ToolStrip />
    <Work featuredOnly />
    <Vision />
    <CallToAction />
  </>
);

export default Home;
