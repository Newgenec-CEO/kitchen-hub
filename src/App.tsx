import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Menu } from "@/components/sections/Menu";
import { Philosophy } from "@/components/sections/Philosophy";
import { AtmosphereBreak } from "@/components/sections/AtmosphereBreak";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Booking } from "@/components/sections/Booking";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Philosophy />
        <AtmosphereBreak />
        <HowItWorks />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}