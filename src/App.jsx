import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Orders from './pages/Orders'
import OrderDetails from "./pages/OrderDetails";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/orders" element={<Orders/>} />
        <Route path="/ordersDetails" element={<OrderDetails/>} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;
