import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
      <WhatsAppButton/>
    </div>
  );
};

export default MainLayout;
