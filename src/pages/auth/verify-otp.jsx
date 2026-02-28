import React, { useState, useEffect } from "react";
import { Container, Box, Typography, Button, Paper, Grid } from "@mui/material";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { verifyOtp, forgotPassword } from "../../redux/thunks/auth.thunk";
import FormInput from "../../Components/common/form/FormInput";
import SecurityIcon from '@mui/icons-material/Security';

export const VerifyOtp = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // 1. Pehle Search Params se email lo, agar wahan nahi hai toh Location State se lo
  const email = searchParams.get("email") || location.state?.email || "";

  const [otp, setOtp] = useState("");
  const { isLoading, error } = useSelector((state) => state.auth);

  // Security Check: Agar email kahin se bhi nahi mili toh wapas bhejo
  useEffect(() => {
    if (!email) {
      console.error("Email is missing in OTP page");
      // navigate("/forgot-password"); // Uncomment this if you want to auto-redirect
    }
  }, [email, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      alert("Email is missing. Please go back and try again.");
      return;
    }

    if (otp.length < 4) {
      alert("Please enter a valid OTP");
      return;
    }

    // Backend dispatch
    const result = await dispatch(verifyOtp({ email, otp }));
    
    if (result.meta.requestStatus === "fulfilled") {
      navigate(`/reset-password`, { state: { email, otp } });
    }
  };

  const handleResendOtp = () => {
    if (email) {
      dispatch(forgotPassword(email));
      alert("OTP has been resent to your email.");
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ marginTop: 12, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Paper elevation={3} sx={{ padding: 4, width: "100%", borderRadius: 3, textAlign: 'center' }}>
          
          <Box sx={{ backgroundColor: '#fff9c4', p: 2, borderRadius: '50%', display: 'inline-flex', mb: 2 }}>
            <SecurityIcon sx={{ fontSize: 40, color: '#fbc02d' }} />
          </Box>

          <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
            Verify OTP
          </Typography>
          
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            We've sent a code to <br /> 
            <b style={{ color: '#1976d2' }}>{email ? email : "Email not found"}</b>
          </Typography>

          <form onSubmit={handleSubmit}>
            <FormInput
              label="Enter 6-Digit Code"
              name="otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              placeholder="0 0 0 0 0 0"
              inputProps={{ 
                maxLength: 6, 
                style: { textAlign: 'center', letterSpacing: '8px', fontSize: '1.5rem' } 
              }}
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
              disabled={isLoading || !otp || !email}
              sx={{ mt: 3, mb: 2, py: 1.5, borderRadius: "10px", fontWeight: 'bold' }}
            >
              {isLoading ? "Verifying..." : "Verify Code"}
            </Button>
            
            <Grid container justifyContent="center">
              <Grid item>
                <Typography variant="body2">
                  Didn't receive code?{" "}
                  <Button 
                    onClick={handleResendOtp} 
                    disabled={!email}
                    sx={{ textTransform: 'none', fontWeight: 'bold', p: 0, minWidth: 'auto', ml: 0.5 }}
                  >
                    Resend
                  </Button>
                </Typography>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};