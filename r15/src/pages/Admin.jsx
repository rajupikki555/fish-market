import { useState,useEffect } from "react";
import axios from "axios";
import { Box,TextField,Button,Typography,Grid } from "@mui/material";

export default function Admin(){

  const [fish,setFish] = useState([]);
  const [form,setForm] = useState({
    name:"",
    price:"",
    type:"",
    image:"",
    description:""
  });

  const loadFish = () => {

    axios.get("http://localhost:8080/fish")
         .then(res => setFish(res.data));

  };

  useEffect(()=>{
    loadFish();
  },[]);

  const addFish = () => {

    axios.post("http://localhost:8080/fish",form)
         .then(()=>{
           loadFish();
         });

  };

  const deleteFish = (id) => {

    axios.delete(`http://localhost:8080/fish/${id}`)
         .then(()=>{
           loadFish();
         });

  };

  return(

    <Box sx={{padding:4}}>

      <Typography variant="h4">Admin Panel</Typography>

      <Box sx={{mt:3}}>

        <TextField label="Fish Name"
        onChange={(e)=>setForm({...form,name:e.target.value})}/>

        <TextField label="Price"
        onChange={(e)=>setForm({...form,price:e.target.value})}/>

        <TextField label="Type"
        onChange={(e)=>setForm({...form,type:e.target.value})}/>

        <TextField label="Image URL"
        onChange={(e)=>setForm({...form,image:e.target.value})}/>

        <TextField label="Description"
        onChange={(e)=>setForm({...form,description:e.target.value})}/>

        <Button variant="contained" onClick={addFish}>
          Add Fish
        </Button>

      </Box>

      <Grid container spacing={3} sx={{mt:4}}>

        {fish.map(item => (

          <Grid item xs={3} key={item.id}>

            <Box sx={{boxShadow:3,p:2}}>

              <img
               src={item.image}
               width="100%"
               height="150"
               alt={item.name}
              />

              <Typography>{item.name}</Typography>

              <Typography>₹{item.price}</Typography>

              <Button
               color="error"
               onClick={()=>deleteFish(item.id)}
              >
               Delete
              </Button>

            </Box>

          </Grid>

        ))}

      </Grid>

    </Box>

  );
}