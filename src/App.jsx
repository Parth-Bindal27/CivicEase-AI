import "./styles/global.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AIChat from "./components/AIChat";
import ServiceSearch from "./components/ServiceSearch";
import ComplaintGenerator from "./components/ComplaintGenerator";
import DocumentAssistant from "./components/DocumentAssistant";
import SchemeRecommender from "./components/SchemeRecommender";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <div className="aurora aurora-one"></div>
      <div className="aurora aurora-two"></div>
      <div className="aurora aurora-three"></div>

      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Navbar />

      <Hero />

      <AIChat />

      <ServiceSearch />

      <ComplaintGenerator />

      <SchemeRecommender />

      <DocumentAssistant />

      <Footer />
    </div>
  );
}

export default App;