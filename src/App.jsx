import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import ProfileSettings from "./pages/ProfileSettings";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Home from './pages/Home'
import Orders from './pages/Orders'
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import OrderDetails from "./pages/OrderDetails";
import Cart from "./pages/Cart";
import WishList from "./pages/WishList";
import LayoutStore from "./components/layouts/LayoutStore";
import PageNotFound from "./pages/PageNotFound";
import ProductsPage from './pages/ProductsPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LayoutStore />} >
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="home" element={<Home />} />
          <Route path="shop" element={<ProductsPage />} />
          <Route path="shop/:category" element={<ProductsPage />} />
          <Route path="wishList" element={<WishList />} />
          <Route path="profile" element={<ProfileSettings />} />
          <Route path="orders" element={<Orders/>} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="order-success/:id" element={<OrderSuccess />} />
          <Route path="orders/:id" element={<OrderDetails />} />
          <Route path="cart" element={<Cart />} />
          <Route path="*" element={<Navigate to={"/home"} replace/>} />
        </Route>
      </Routes>
    </BrowserRouter>
      );
}

export default App;
