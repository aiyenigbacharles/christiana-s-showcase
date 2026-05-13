import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Intro } from "@/components/site/Intro";
import { Stats } from "@/components/site/Stats";
import { Services } from "@/components/site/Services";
import { Work } from "@/components/site/Work";
import { Process } from "@/components/site/Process";
import { About } from "@/components/site/About";
import { Testimonial } from "@/components/site/Testimonial";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Christiana Salawudeen — Product Designer & Virtual Assistant" },
      {
        name: "description",
        content:
          "Product Designer (Web & Mobile) and Virtual Assistant based in Abuja, Nigeria. Helping founders ship beautiful digital products and run smarter operations.",
      },
      { property: "og:title", content: "Christiana Salawudeen — Product Designer & VA" },
      {
        property: "og:description",
        content:
          "Beautiful product design, AI workflow automation, and virtual assistance for modern founders.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Stats />
        <Services />
        <Work />
        <Process />
        <About />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
