import { AppBar, Toolbar, Typography, Button, Badge,TextField } from "@mui/material";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {

  const { cart } = useContext(CartContext);

  return (
    <AppBar position="static">
      <Toolbar>
         
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          🐟 Fish Market
        </Typography>
<TextField
  variant="outlined"
  size="small"
  placeholder="Search fish..."
  sx={{ background: "white", borderRadius: 1, marginRight: 2 }}
/>
        <Button color="inherit" component={Link} to="/">
          Home
        </Button>

        <Button color="inherit" component={Link} to="/products">
          Products
        </Button>

        <Button color="inherit" component={Link} to="/cart">
          <Badge badgeContent={cart.length} color="error">
            Cart
          </Badge>
        </Button>

        <Button color="inherit" component={Link} to="/login">
          Login
        </Button>
         <Button color="inherit" component={Link} to="/register">
          Register
        </Button>
        <Button color="inherit" component={Link} to="/admin">
Admin
</Button>
      </Toolbar>
      
    </AppBar>
  );
}