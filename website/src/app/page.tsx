import Hero from "@/components/sections/Hero";
import Problems from "@/components/sections/Problems";
import Explore from "@/components/sections/Explore";
import HowItWorks from "@/components/sections/HowItWorks";
import Portfolio from "@/components/sections/Portfolio";
import About from "@/components/sections/About";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import StickyWhatsApp from "@/components/interactive/StickyWhatsApp";

export default function Home() {
  return (
    <main>
      {/* Hero Section - Viewport 1 */}
      <Hero />

      {/* Problems Section - Viewport 2 */}
      <Problems />

      {/* Explore/Services Section - Viewport 3 */}
      <Explore />

      {/* How It Works Section - Viewport 4 */}
      <HowItWorks />

      {/* Portfolio Section - Viewport 5 */}
      <Portfolio />

      {/* About Us Section - Viewport 7 */}
      <About />

      {/* FAQ Section - Viewport 8 */}
      <FAQ />

      {/* Final CTA Section - Viewport 9 */}
      <FinalCTA />

      {/* Sticky WhatsApp Button (Mobile Only) */}
      <StickyWhatsApp />
    </main>
  );
}
