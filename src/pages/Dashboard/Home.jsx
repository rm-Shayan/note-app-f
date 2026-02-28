import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Card,
  CardContent,
} from "@mui/material";

export const Home = () => {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f4f6f8" }}>
      
      {/* Hero Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={6}
          alignItems="center"
          justifyContent="space-between"
        >
          {/* Left Content */}
          <Box flex={1}>
            <Typography variant="h3" fontWeight="bold" gutterBottom>
              Welcome to My App
            </Typography>

            <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
              Build scalable and modern applications using React and
              Material UI with clean architecture and professional UI.
            </Typography>

            <Button variant="contained" size="large">
              Get Started
            </Button>
          </Box>

          {/* Right Image */}
         <Box
  component="img"
  src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
  alt="React Logo"
  sx={{
    width: { xs: "100%", md: "50%" },
    borderRadius: 3,
    boxShadow: 3,
  }}
/>
        </Stack>
      </Container>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          textAlign="center"
          gutterBottom
        >
          Features
        </Typography>

        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={4}
          sx={{ mt: 4 }}
        >
          {[1, 2, 3].map((item) => (
            <Card key={item} sx={{ flex: 1, boxShadow: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight="bold">
                  Feature {item}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  Clean responsive layout built using MUI Stack and Box.
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};