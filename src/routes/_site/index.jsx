import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import TrustBar from "@/components/site/TrustBar";
import QuickServices from "@/components/site/QuickServices";
import CtaBand from "@/components/site/CtaBand";
import Booking from "@/components/site/Booking";

export const Route = createFileRoute("/_site/")({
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
  return (
    <>
      <Hero />
      <TrustBar />
      <QuickServices />
      <CtaBand />
      <Booking />
    </>
  );
}