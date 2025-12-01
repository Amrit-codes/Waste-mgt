import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Schedule } from "./components/Schedule";
import { WasteClassifier } from "./components/WasteClassifier";
import { Giveaway } from "./components/Giveaway";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Services />
      <Schedule />
      <WasteClassifier />
      <Giveaway />
      <Contact />
      <Footer />
    </div>
  );
}
