import { Navbar, Footer, MobileCTA } from "@/components/layout";
import {
  Hero,
  Services,
  GalleryPreview,
  BeforeAfter,
  Testimonials,
} from "@/components/sections";
import { QuoteForm } from "@/components/forms";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <GalleryPreview />
        <BeforeAfter />
        <Testimonials />
        <QuoteForm />
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
