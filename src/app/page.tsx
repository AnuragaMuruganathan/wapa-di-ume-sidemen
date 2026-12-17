import Intro from "@/components/Intro";
import Motion from "@/components/Motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Valley from "@/components/Valley";
import Stays from "@/components/Stays";
import Dining from "@/components/Dining";
import Wellness from "@/components/Wellness";
import Experiences from "@/components/Experiences";
import Weddings from "@/components/Weddings";
import Offers from "@/components/Offers";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Intro />
      <a className="skip" href="#main">Skip to main content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Valley />
        <Stays />
        <Dining />
        <Wellness />
        <Experiences />
        <Weddings />
        <Offers />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
