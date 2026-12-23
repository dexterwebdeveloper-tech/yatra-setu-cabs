
import { useEffect } from "react";

export default function WebMCP() {
  useEffect(() => {
    if (!navigator.modelContext) {
      console.info("WebMCP is not supported in this browser.");
      return;
    }

    try {
      navigator.modelContext.registerTool({
        name: "search_yatra_setu_cabs",
        description:
          "Find cab booking options through Yatra Setu Cabs.",

        inputSchema: {
          type: "object",
          properties: {
            pickup: {
              type: "string",
              description: "Pickup location"
            },
            drop: {
              type: "string",
              description: "Destination location"
            },
            travel_date: {
              type: "string",
              description: "Travel date"
            }
          },
          required: ["pickup", "drop"]
        },

        execute: async ({ pickup, drop, travel_date }) => {
          const params = new URLSearchParams({
            pickup,
            drop
          });

          if (travel_date) {
            params.set("date", travel_date);
          }

          return {
            message: "Continue to Yatra Setu Cabs to enquire about your journey.",
            booking_url:
              "https://yatrasetucabs.com/?" + params.toString()
          };
        }
      });

      console.info("Yatra Setu WebMCP tool registered.");
    } catch (error) {
      console.error("WebMCP registration failed:", error);
    }
  }, []);

  return null;
}
