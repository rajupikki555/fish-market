import React, { useEffect, useState } from "react";
import axios from "axios";

function FeaturedProducts() {

  const [fish, setFish] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:8080/fish")
      .then(res => {
        setFish(res.data);
      })
      .catch(err => console.log(err));

  }, []);

  return (
    <div>

      <h2>Fresh Fish</h2>

      {fish.map(item => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
        </div>
      ))}

    </div>
  );
}

export default FeaturedProducts;