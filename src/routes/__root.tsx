import * as React from "react";

import SideBar from "@/components/SideBar";
import { createRootRoute, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <SideBar />
      <main className="bg-background min-h-screen ml-54.5 p-7.5">
        <Outlet />
      </main>
    </React.Fragment>
  );
}
