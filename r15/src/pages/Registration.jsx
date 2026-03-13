import { useState } from "react";
import axios from "axios";
import { Box, TextField, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Register(){

  const navigate = useNavigate();

  const [user,setUser] = useState({
    name:"",
    email:"",
    password:""
  });

  const handleRegister = async () => {

    const res = await axios.post(
      "http://localhost:8080/api/auth/register",
      user
    );

    alert(res.data);

    if(res.data === "Registration Successful"){
      navigate("/login");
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
        Create Account
      </Typography>

      <TextField
        fullWidth
        label="Name"
        sx={{mb:2}}
        onChange={(e)=>setUser({...user,name:e.target.value})}
      />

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
        onClick={handleRegister}
      >
        Register
      </Button>

    </Box>

  );
}