import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Preloader from "./components/layout/Preloader.jsx";
import Topbar from "./components/layout/Topbar.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import ChatWidget from "./components/layout/ChatWidget.jsx";
import ScrollTop from "./components/layout/ScrollTop.jsx";
import HomePage from "./pages/HomePage.jsx";
import HomeTwoPage from "./pages/HomeTwoPage.jsx";
import YachtRentPage from "./pages/YachtRentPage.jsx";
import DestinationsPage from "./pages/DestinationsPage.jsx";
import DestinationDetailsPage from "./pages/DestinationDetailsPage.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Preloader />
      <Topbar />
      <Navbar />
      <main key={pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home-two" element={<HomeTwoPage />} />
          <Route path="/yacht-rent" element={<YachtRentPage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/destinations-details" element={<DestinationDetailsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <ScrollTop />
      <ChatWidget />
    </>
  );
}
