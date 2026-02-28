import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Container, Box, Typography, CircularProgress, Button, Paper } from "@mui/material";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { verifyEmail } from "../../redux/thunks/auth.thunk";

export const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  
  // URL se token aur email dono nikal liye
  const token = searchParams.get("token"); 
  const email = searchParams.get("email"); 
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const triggerVerification = async () => {
      // Ab hum check karenge ke dono cheezein mil rahi hain ya nahi
      if (token && email) {
        // Thunk ko dono parameters bhej diye as an object
        const result = await dispatch(verifyEmail({ email, token })); 
        
        if (result.meta.requestStatus === "fulfilled") {
          setVerified(true);
          
          // 3 seconds ka wait taaki user success message dekh sake
          setTimeout(() => {
            // Reset password page par redirect aur email state mein pass kar di
            navigate(`/login`, { state: { email: email } });
          }, 3000);
        }
      }
    };

    triggerVerification();
  }, [token, email, dispatch, navigate]);

  return (
    <Container maxWidth="sm">
      <Box sx={{ marginTop: 15, display: "flex", justifyContent: "center" }}>
        <Paper elevation={3} sx={{ padding: 5, textAlign: "center", borderRadius: 4, width: '100%' }}>
          
          {isLoading ? (
            <Box>
              <CircularProgress size={60} sx={{ mb: 3 }} />
              <Typography variant="h5" sx={{ fontWeight: '500' }}>Verifying your account...</Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                Please wait while we validate your link for <b>{email}</b>
              </Typography>
            </Box>
          ) : verified ? (
            <Box>
              <CheckCircleOutlineIcon sx={{ fontSize: 80, color: "success.main", mb: 2 }} />
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                Email Verified!
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                Success! Taking you to set your new password.
              </Typography>
              <CircularProgress size={24} sx={{ mt: 2 }} />
            </Box>
          ) : (
            <Box>
              <ErrorOutlineIcon sx={{ fontSize: 80, color: "error.main", mb: 2 }} />
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                Verification Failed
              </Typography>
              <Typography variant="body1" color="error" sx={{ mb: 4 }}>
                {error || "The verification link is invalid or has expired."}
              </Typography>
              <Button 
                variant="contained" 
                onClick={() => navigate("/forgot-password")}
                sx={{ borderRadius: 2, textTransform: 'none' }}
              >
                Request New Link
              </Button>
            </Box>
          )}
        </Paper>
      </Box>
    </Container>
  );
};