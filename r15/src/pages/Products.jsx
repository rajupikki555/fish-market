import { Grid, Box, Typography } from "@mui/material";
import FishCard from "../components/FishCard";

export default function Products() {

  const fish = [
    { id:1, name:"Salmon Fish", price:500, image:"https://images.unsplash.com/photo-1544943910-4c1dc44aab44" },
    { id:2, name:"Tuna Fish", price:400, image:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d" },
    { id:3, name:"King Fish", price:650, image:"https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62" },
    { id:4, name:"Prawns", price:700, image:"https://images.unsplash.com/photo-1625943553852-781c6dd46faa" }
  ];

  return (

    <Box sx={{ padding:3 }}>

      <Typography variant="h4" sx={{ mb:3 }}>
        Fresh Fish Products
      </Typography>

      <Grid container spacing={3}>

        {fish.map((item) => (
          <FishCard key={item.id} fish={item} />
        ))}

      </Grid>

    </Box>

  );
}