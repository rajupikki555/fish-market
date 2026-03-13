import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: "#1976d2",
        color: "white",
        padding: 3,
        textAlign: "center"
      }}
    >
      <Typography>
        © 2026 Fish Market. All Rights Reserved.
      </Typography>
    </Box>
  );
}