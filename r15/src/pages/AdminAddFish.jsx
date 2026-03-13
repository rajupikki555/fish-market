import React, { useState } from "react";
import axios from "axios";

function AdminAddFish() {

  const [fish, setFish] = useState({
    name: "",
    price: "",
    image: ""
  });

  const handleChange = (e) => {
    setFish({
      ...fish,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:8080/fish", fish);

    alert("Fish Added Successfully!");

    setFish({
      name: "",
      price: "",
      image: ""
    });
  };

  return (
    <div style={{padding:"40px"}}>

      <h2>Add Fish Product</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Fish Name"
          value={fish.name}
          onChange={handleChange}
        />

        <br/><br/>

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={fish.price}
          onChange={handleChange}
        />

        <br/><br/>

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={fish.image}
          onChange={handleChange}
        />

        <br/><br/>

        <button type="submit">Add Fish</button>

      </form>

    </div>
  );
}

export default AdminAddFish;