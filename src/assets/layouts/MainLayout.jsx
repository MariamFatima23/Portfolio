import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";

export default function MainLayout({ children }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)" }}>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
