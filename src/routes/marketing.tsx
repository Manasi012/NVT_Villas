import { createFileRoute } from "@tanstack/react-router";
import { NvtVillasLandingPage } from "./index";

export const Route = createFileRoute("/marketing")({
  component: NvtVillasLandingPage,
});
