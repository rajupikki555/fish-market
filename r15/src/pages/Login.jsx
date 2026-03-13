import { useState } from "react";
import axios from "axios";
import { Box, TextField, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Login(){

  const navigate = useNavigate();

  const [user,setUser] = useState({
    email:"",
    password:""
  });

  const handleLogin = async () => {

    const res = await axios.post(
      "http://localhost:8080/api/auth/login",
      user
    );

    if(res.data === "Login Success"){

      localStorage.setItem("user",user.email);

      alert("Login Successful");

      navigate("/products");

    } else {

      alert(res.data);

    }

  };

  return(

    <Box sx={{
      width:350,
      margin:"auto",
      marginTop:10,
      padding:4,
      boxShadow:3
    }}>

      <Typography variant="h5" sx={{mb:2}}>
        Login
      </Typography>

      <TextField
        fullWidth
        label="Email"
        sx={{mb:2}}
        onChange={(e)=>setUser({...user,email:e.target.value})}
      />

      <TextField
        fullWidth
        type="password"
        label="Password"
        sx={{mb:2}}
        onChange={(e)=>setUser({...user,password:e.target.value})}
      />

      <Button
        fullWidth
        variant="contained"
        onClick={handleLogin}
      >
        Login
      </Button>

    </Box>

  );
}