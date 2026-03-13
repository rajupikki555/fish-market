import { Box, Typography, FormControlLabel, Checkbox } from "@mui/material";

export default function Filters() {

  return (

    <Box sx={{
      padding:2,
      borderRight:"1px solid #ddd",
      height:"100%"
    }}>

      <Typography variant="h6">
        Filters
      </Typography>

      <Typography sx={{ marginTop:2 }}>
        Fish Type
      </Typography>

      <FormControlLabel control={<Checkbox />} label="Sea Fish" />
      <FormControlLabel control={<Checkbox />} label="River Fish" />
      <FormControlLabel control={<Checkbox />} label="Shell Fish" />

      <Typography sx={{ marginTop:2 }}>
        Price
      </Typography>

      <FormControlLabel control={<Checkbox />} label="₹300 - ₹500" />
      <FormControlLabel control={<Checkbox />} label="₹500 - ₹700" />

    </Box>

  );

}