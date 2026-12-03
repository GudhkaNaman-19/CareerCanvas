import Header from "../../components/Header.jsx";
import HeroSection from "./Hero/HeroSection.jsx";
import FeaturesSection from "./Features/FeaturesSection.jsx";
import TemplatesSection from "./Templates/TemplatesSection.jsx";
import HowItWorks from "./HowItWorks/HowItWorks.jsx";
import CtaSection from "./CtaSection/CtaSection.jsx";
import Footer from "../../components/Footer.jsx";
import "./LandingPage.css";

function LandingPage() {
  return (
    <div className="landing-page">

      <Header />

      <main>

        <HeroSection />

        <FeaturesSection />

        <TemplatesSection />

        <HowItWorks />

        <CtaSection />

      </main>
      
      <Footer />

    </div>
  );
}

export default LandingPage;
