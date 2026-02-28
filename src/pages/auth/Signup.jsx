import React, { useState } from "react";
import { 
  Container, Box, Typography, Button, Paper, Link, Grid, 
  Dialog, DialogTitle, DialogContent, DialogActions 
} from "@mui/material";
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead'; // Icon for modal
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../redux/thunks/auth.thunk";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import FormInput from "../../Components/common/form/FormInput";

export const Register = () => {
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    password: "",
  });
  
  // Modal state
  const [openModal, setOpenModal] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerUser(formData));
    
    if (result.meta.requestStatus === "fulfilled") {
      setOpenModal(true); // Alert ki jagah Modal open hoga
    }
  };

 const handleCloseModal = () => {
    setOpenModal(false);
    // External link ke liye window.location use karein
    window.location.href = "https://mail.google.com/mail";
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ marginTop: 8, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Paper elevation={3} sx={{ padding: 4, width: "100%", borderRadius: 3 }}>
          <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: "bold", color: "#1976d2" }}>
            Create Account
          </Typography>
          {/* ... baki form same rahega ... */}
          
          <form onSubmit={handleSubmit}>
             <FormInput label="Username" name="userName" value={formData.userName} onChange={handleChange} required />
             <FormInput label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} required />
             <FormInput label="Password" name="password" type="password" value={formData.password} onChange={handleChange} required />

            {error && <Typography color="error" variant="caption" sx={{ mt: 1, display: 'block' }}>{error}</Typography>}

            <Button type="submit" fullWidth variant="contained" size="large" disabled={isLoading} sx={{ mt: 3, mb: 2, py: 1.5, borderRadius: "10px" }}>
              {isLoading ? "Creating Account..." : "Sign Up"}
            </Button>
            
            <Grid container justifyContent="center">
              <Grid item>
                <Typography variant="body2">
                  Already have an account? <Link component={RouterLink} to="/login" sx={{ fontWeight: 'bold' }}>Login</Link>
                </Typography>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </Box>

      {/* --- Success Verification Modal --- */}
      <Dialog 
        open={openModal} 
        onClose={handleCloseModal}
        PaperProps={{ sx: { borderRadius: 3, padding: 2, textAlign: 'center' } }}
      >
        <DialogContent>
          <MarkEmailReadIcon sx={{ fontSize: 60, color: '#1976d2', mb: 2 }} />
          <DialogTitle sx={{ fontWeight: 'bold', pt: 0 }}>Check Your Email</DialogTitle>
          <Typography variant="body1" color="textSecondary">
            We have sent a verification link to <b>{formData.email}</b>. 
            Please verify your account to continue.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button 
            onClick={handleCloseModal} 
            variant="contained" 
            sx={{ px: 4, borderRadius: 2 }}
          >
            Go to  Mail Box
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};