import Hero from "./components/landing/Hero";
import HowItWorks from "./components/landing/HowItWorks";
import WhyChooseUs from "./components/landing/WhyChooseUs";
import Testimonials from "./components/landing/Testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
    </main>
  );
}
