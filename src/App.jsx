import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import {Login} from "./pages/auth/Login";
import { Register} from "./pages/auth/Signup";
import {ForgotPassword} from "./pages/auth/forgot-password";
import {VerifyOtp} from "./pages/auth/verify-otp";
import {ResetPassword} from "./pages/auth/Reset-password";
import  {Home} from "./pages/Dashboard/Home";
import { VerifyEmail } from "./pages/auth/verify-email";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
          <Route  index path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
       <Route path="/verify-email" element={<VerifyEmail />} />

        {/* Protected Route (Abhi simple rkh rhe hain, baad mein logic add karenge) */}
        <Route path="/dashboard" element={<Home/>} />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;