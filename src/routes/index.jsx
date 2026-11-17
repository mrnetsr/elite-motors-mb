import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import TrustBar from "@/components/site/TrustBar";
import ServiceMenu from "@/components/site/ServiceMenu";
import Booking from "@/components/site/Booking";
import Testimonials from "@/components/site/Testimonials";
import Footer from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Elite Motors Inc. — Mercedes-Benz Specialists in Mission Viejo, CA" },
      {
        name: "description",
        content:
          "The dealer alternative for Mercedes-Benz in South Orange County. Factory-level service, Service A/B, brakes, A/C and diagnostics at independent pricing. Free estimate and online booking.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [preset, setPreset] = useState({ service: "", token: 0 });

  const requestQuote = (service) => {
    setPreset({ service, token: Date.now() });
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div id="top" className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <ServiceMenu onRequestQuote={requestQuote} />
        <Booking presetService={preset.service} presetToken={preset.token} />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}