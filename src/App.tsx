import { useSmoothScroll } from "@/lib/motion/useSmoothScroll";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import TestimonialMarquee from "@/sections/TestimonialMarquee";
import Hero from "@/sections/Hero";
import TrustBadges from "@/sections/TrustBadges";
import Ingredients from "@/sections/Ingredients";
import EditorialBenefits from "@/sections/EditorialBenefits";
import Journey from "@/sections/Journey";
import Guarantee from "@/sections/Guarantee";
import Footer from "@/sections/Footer";

export default function App() {
  useSmoothScroll();

  return (
    <>
      <AnnouncementBar saleEndsAt={Date.now() + 1000 * 60 * 60 * 2} />
      <Header />
      <TestimonialMarquee />
      <main>
        <Hero />
        <TrustBadges />
        <Ingredients />
        <EditorialBenefits />
        <Journey />
        <Guarantee />
      </main>
      <Footer />
    </>
  );
}
