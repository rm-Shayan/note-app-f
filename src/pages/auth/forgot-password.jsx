import React, { useState } from "react";
import { Container, Box, Typography, Button, Paper, Link } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { forgotPassword } from "../../redux/thunks/auth.thunk";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import FormInput from "../../Components/common/form/FormInput";
import EmailIcon from '@mui/icons-material/Email';

export const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(forgotPassword(email));
    
    if (result.meta.requestStatus === "fulfilled") {
      // Success par Verify OTP page par bhej rahe hain aur email state mein pass kar rahe hain
      navigate(`/verify-otp?email=${email}`, { state: { email } });
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ marginTop: 12, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Paper elevation={3} sx={{ padding: 4, width: "100%", borderRadius: 3, textAlign: 'center' }}>
          
          <Box sx={{ backgroundColor: '#e3f2fd', p: 2, borderRadius: '50%', display: 'inline-flex', mb: 2 }}>
            <EmailIcon sx={{ fontSize: 40, color: '#1976d2' }} />
          </Box>

          <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
            Forgot Password?
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            Enter your email address and we'll send you an OTP to reset your password.
          </Typography>

          <form onSubmit={handleSubmit}>
            <FormInput
              label="Email Address"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="e.g. user@example.com"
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
              sx={{ 
                mt: 3, 
                mb: 2, 
                py: 1.5, 
                borderRadius: "10px", 
                textTransform: "none", 
                fontSize: "1rem" 
              }}
            >
              {isLoading ? "Sending OTP..." : "Send OTP"}
            </Button>
            
            <Link component={RouterLink} to="/login" sx={{ textDecoration: 'none', fontWeight: 'bold' }}>
              Back to Login
            </Link>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};