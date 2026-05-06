import Navbar from "./components/Navbar.jsx";
import Hero from "./pages/Hero.jsx";
import Footer from "./components/Footer.jsx";
import ShopDetails from "./pages/ShopDetails.jsx";
import CartPage from "./pages/CartPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import Shop from "./pages/Shop.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";


// const Shop = () => <h2>Shop Page</h2>;

function App() {
  return (
    <>
     <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Hero />} />

        {/* Shop Page */}
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop-details" element={<ShopDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
    
      
    </>
  );
}

export default App;