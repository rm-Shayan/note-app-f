import React, { useState } from "react";
import { Container, Box, Typography, Button, Paper, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff, LockReset } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { resetPassword } from "../../redux/thunks/auth.thunk";
import { useNavigate, useLocation } from "react-router-dom";
import FormInput from "../../Components/common/form/FormInput";

export const ResetPassword = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Verify OTP page se humne state pass ki hogi (email aur otp)
  // Agar direct access hai toh default empty
  const emailFromState = location.state?.email || "";
  const otpFromState = location.state?.otp || "";

  const [formData, setFormData] = useState({
    email: emailFromState,
    otp: otpFromState,
    newPassword: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const { isLoading, error } = useSelector((state) => state.auth);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const result = await dispatch(resetPassword({
      email: formData.email,
      otp: formData.otp,
      newPassword: formData.newPassword
    }));

    if (result.meta.requestStatus === "fulfilled") {
      alert("Password updated successfully! Please login.");
      navigate("/login");
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 10, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Paper elevation={6} sx={{ p: 4, width: "100%", borderRadius: 4, textAlign: 'center' }}>
          
          <LockReset sx={{ fontSize: 50, color: 'primary.main', mb: 1 }} />
          
          <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
            Set New Password
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            Almost there! Enter your new secure password below.
          </Typography>

          <form onSubmit={handleSubmit}>
            {/* Email aur OTP readonly honge agar piche se aa rahe hain */}
            <FormInput 
              label="Email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              disabled={!!emailFromState} 
              required 
            />
            
            <FormInput 
              label="OTP Code" 
              name="otp" 
              value={formData.otp} 
              onChange={handleChange} 
              disabled={!!otpFromState}
              required 
            />

            <FormInput
              label="New Password"
              name="newPassword"
              type={showPassword ? "text" : "password"}
              value={formData.newPassword}
              onChange={handleChange}
              required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <FormInput
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            {error && (
              <Typography color="error" variant="caption" sx={{ mt: 1, display: 'block' }}>
                {error}
              </Typography>
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={isLoading}
              sx={{ mt: 3, py: 1.5, borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}
            >
              {isLoading ? "Updating..." : "Reset Password"}
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

