import { SiteLayout } from "@/components/layout/SiteLayout";
import { Outlet } from "@tanstack/react-router";

export default function App() {
  return (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  );
}
