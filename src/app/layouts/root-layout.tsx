import { Outlet } from "react-router";
import { Navigation } from "../components/navigation";
import { Footer } from "../components/footer";

export function RootLayout() {
  return (
    <div className="relative min-h-screen bg-white text-[#0B0B0C]">
      <Navigation />
      <main className="relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}