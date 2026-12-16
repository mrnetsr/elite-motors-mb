import { createFileRoute } from "@tanstack/react-router";
import Testimonials from "@/components/site/Testimonials";
import CtaBand from "@/components/site/CtaBand";

export const Route = createFileRoute("/_site/reviews")({
  head: () => ({
    meta: [
      { title: "Customer Reviews — Elite Motors Inc." },
      {
        name: "description",
        content:
          "What Mercedes-Benz owners in Mission Viejo and South Orange County say about Elite Motors. Dealership-level work at independent pricing, verified on Google and Carfax.",
      },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <>
      <Testimonials />
      <CtaBand
        eyebrow="Join the reviews"
        title="Bring us the quote you already have and compare."
        body="Most of our customers arrive with a dealership estimate in hand. Send the car details and we will show you what the same work costs here, with the parts named before anything is ordered."
      />
    </>
  );
}