import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Van from "@/components/Van";
import Groomers from "@/components/Groomers";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <Van />
      <Groomers />
      <Gallery />
      <Reviews />
      <Booking />
      <Footer />
    </main>
  );
}
