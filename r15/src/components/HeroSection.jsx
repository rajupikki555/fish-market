import { Box, Typography, Button } from "@mui/material";

export default function HeroSection() {

  return (

    <Box
      sx={{
        height: "70vh",
        backgroundImage:
          "url(https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center"
      }}
    >

      <Typography variant="h2" fontWeight="bold">
        Fresh Fish Delivered
      </Typography>

      <Typography variant="h5" sx={{ mt: 2 }}>
        Order Fresh Seafood Online
      </Typography>

      <Button
        variant="contained"
        size="large"
        sx={{ mt: 3 }}
      >
        Shop Now
      </Button>

    </Box>

  );

}