import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Box, Typography, Button } from "@mui/material";

export default function Cart(){

  const { cart, removeFromCart } = useContext(CartContext);

  return(

    <Box sx={{ padding:4 }}>

      <Typography variant="h4">
        Shopping Cart
      </Typography>

      {cart.map(item => (

        <Box key={item.id} sx={{ marginTop:2 }}>

          <Typography>
            {item.name} - ₹{item.price}
          </Typography>

          <Button
            color="error"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </Button>

        </Box>

      ))}

    </Box>

  );
}