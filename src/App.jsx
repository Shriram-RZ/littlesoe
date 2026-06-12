import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Preloader from "./components/Preloader.jsx";

export default function App() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
