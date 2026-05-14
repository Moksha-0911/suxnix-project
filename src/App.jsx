import Navbar from "./components/Navbar.jsx";
import Hero from "./pages/Hero.jsx";
import Footer from "./components/Footer.jsx";
import ShopDetails from "./pages/ShopDetails.jsx";
import CartPage from "./pages/CartPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import OurBlog from "./pages/OurBlog.jsx";
import BlogDetails from "./pages/BlogDetails.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import SearchResults from "./pages/SearchResults.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import Shop from "./pages/Shop.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import { CartProvider } from "./context/CartContext.jsx";


// const Shop = () => <h2>Shop Page</h2>;

function App() {
  return (
    <CartProvider>
     <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Hero />} />
        {/* Shop Page */}
        <Route path="/shop" element={<Shop />} />
        {/* Shop Details Page */}
        <Route path="/shop-details" element={<ShopDetails />} />
        {/* Cart Page */}
        <Route path="/cart" element={<CartPage />} />
        {/* Login Page */}
        <Route path="/login" element={<LoginPage />} />
        {/* Register Page */}
        <Route path="/register" element={<RegisterPage />} />
        {/* Blog Page */}
        <Route path="/our-blog" element={<OurBlog />} />
        {/* Blog Details Page */}
        <Route path="/blog-details" element={<BlogDetails />} />
        {/* Contact Us Page */}
        <Route path="/contact-us" element={<ContactUs />} />
        {/* Search Results Page */}
        <Route path="/search" element={<SearchResults />} />
        {/* Product Details Page */}
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>

      <Footer />
    </BrowserRouter>
    </CartProvider>
  );
}

export default App;