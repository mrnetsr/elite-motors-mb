import { createFileRoute } from "@tanstack/react-router";
import ServiceMenu from "@/components/site/ServiceMenu";
import CtaBand from "@/components/site/CtaBand";

export const Route = createFileRoute("/_site/services")({
  head: () => ({
    meta: [
      { title: "Mercedes-Benz Service Menu — Elite Motors Inc." },
      {
        name: "description",
        content:
          "Routine maintenance, engine and transmission diagnostics, brake repair and A/C service for Mercedes-Benz in Mission Viejo. Every job quoted upfront before parts are ordered.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <ServiceMenu />
      <CtaBand
        eyebrow="Priced before a wrench turns"
        title="Tell us the model and the symptom. We come back with a real estimate."
        body="Select a category above, then send your vehicle details. A service writer or the owner replies with a written estimate and confirms your drop-off window, usually the same business day."
      />
    </>
  );
}