
import { Hero } from "@/components/Hero";
import { Header } from "@/components/Header";
import { About } from "@/components/About";
import { Flavors } from "@/components/Flavors";
import { PromotionTimer } from "@/components/PromotionTimer";
import { FreeShippingBanner } from "@/components/FreeShippingBanner";
import { FlavorQuiz } from "@/components/FlavorQuiz";
import { ProductCatalog } from "@/components/ProductCatalog";
import { Gallery } from "@/components/Gallery";
import { InstagramFeed } from "@/components/InstagramFeed";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { LocationMap } from "@/components/LocationMap";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <PromotionTimer />
      <About />
      <Flavors />
      <FreeShippingBanner />
      <FlavorQuiz />
      <ProductCatalog />
      <Gallery />
      <InstagramFeed />
      <Testimonials />
      <FAQ />
      <LocationMap />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
