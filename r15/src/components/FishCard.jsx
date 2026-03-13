import { Card, CardMedia, CardContent, Typography, Button, Grid } from "@mui/material";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function FishCard({ fish }) {

  const { addToCart } = useContext(CartContext);

  if (!fish) return null;   // prevents crash

  return (
    <Grid item xs={12} sm={6} md={4} lg={3}>

      <Card sx={{ borderRadius:3, boxShadow:3 }}>

        <CardMedia
          component="img"
          height="180"
          image={fish.image}
          alt={fish.name}
        />

        <CardContent>

          <Typography variant="h6">
            {fish.name}
          </Typography>

          <Typography color="primary">
            ₹{fish.price}
          </Typography>

          <Button
            fullWidth
            variant="contained"
            sx={{ mt:1 }}
            onClick={() => addToCart(fish)}
          >
            Add To Cart
          </Button>

        </CardContent>

      </Card>

    </Grid>
  );
}