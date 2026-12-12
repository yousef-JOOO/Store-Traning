import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import ProfileSettings from "./pages/ProfileSettings";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import WishList from "./pages/WishList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/wishList" element={<WishList />} />

        <Route path="/profile" element={<ProfileSettings />} />
        <Route path="/" element={<Navigate to="/profile" replace />} />
        <Route path="*" element={<Navigate to="/profile" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
