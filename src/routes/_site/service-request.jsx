import { createFileRoute } from "@tanstack/react-router";
import Booking from "@/components/site/Booking";

export const Route = createFileRoute("/_site/service-request")({
  head: () => ({
    meta: [
      { title: "Service Request — Elite Motors Inc., Mission Viejo" },
      {
        name: "description",
        content:
          "Send your Mercedes model, service and preferred drop-off day to Elite Motors Inc. in Mission Viejo for a written estimate and an appointment confirmation.",
      },
    ],
  }),
  component: ServiceRequestPage,
});

function ServiceRequestPage() {
  return <Booking showPhotos={false} />;
}