import DashBoard from "@/pages/DashBoard";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({
  component: DashBoard,
});
