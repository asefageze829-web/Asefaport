
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "../common/ScrollToTop";
import AnimatedBackground from "../common/AnimatedBackground";

function Layout({ children }) {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-dark text-white">

      <AnimatedBackground />

      <div className="relative z-10">
        <Navbar />

        <main className="min-h-screen">
          {children}
        </main>

        <Footer />

        <ScrollToTop />
      </div>

    </div>
  );
}

export default Layout;
