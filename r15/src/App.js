import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import ProductDetails from "./pages/ProductDetails";
import AdminDashboard from "./pages/AdminDashboard";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminAddFish from "./pages/AdminAddFish";
import Register from "./pages/Registration"; 
import Admin from "./pages/Admin"; 
function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
    
        <Route path="/" element={<LandingPage />} />

        <Route path="/products" element={<Products />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/checkout" element={<Checkout />} />
          <Route path="/register" element={<Register />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/add-fish" element={<AdminAddFish />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;