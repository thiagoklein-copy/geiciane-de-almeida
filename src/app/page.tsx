import Hero from "@/components/Hero";
import About from "@/components/About";
import Approach from "@/components/Approach";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTABand from "@/components/CTABand";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Approach />
      <Process />
      <Testimonials />
      <FAQ />
      <CTABand />
      <ContactForm />
      <Footer />
    </main>
  );
}
