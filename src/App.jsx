import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import ProfileSettings from "./pages/ProfileSettings";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Home from './pages/Home'
import Orders from './pages/Orders'
import OrderDetails from "./pages/OrderDetails";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/profile" element={<ProfileSettings />} />
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="*" element={<h2>PAGE Not FOUND</h2>} />
        <Route path="/orders" element={<Orders/>} />
        <Route path="/ordersDetails" element={<OrderDetails/>} />

      </Routes>
    </BrowserRouter>
      );
}

export default App;
