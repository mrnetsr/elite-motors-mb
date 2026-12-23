import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public-routes/service-request")({
  server: {
    handlers: {
      POST: async ({ request, context }) => {
        const { createServiceRequest, requestSchema } = await import(
          "@/lib/service-request.server"
        );

        let body;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid request" }, { status: 400 });
        }

        const parsed = requestSchema.safeParse(body);
        if (!parsed.success) {
          return Response.json(
            { error: "Please check the details and try again." },
            { status: 400 }
          );
        }

        const env = context?.cloudflare?.env || context?.env;
        const result = await createServiceRequest(env, parsed.data);
        return Response.json(result);
      },
    },
  },
});
