import Navbar from "../components/landing/navbar";
import HeroCarousel from "../components/landing/hero-carousel";
import CategoryIcons from "../components/landing/category-icons";
import EventCarousel from "../components/landing/event-carousel";
import EventGrid from "../components/landing/event-grid";
import Footer from "../components/landing/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--gf-bg)] text-[var(--gf-text)]">
      <Navbar />
      <HeroCarousel />
      <EventCarousel />
      <EventGrid title="Event Menarik Lainnya" subtitle="Temukan konser, seminar, workshop, dan berbagai event menarik lainnya" />
      <CategoryIcons />
      <EventGrid title="Event Terdekat" />
      <Footer />
    </main>
  );
}