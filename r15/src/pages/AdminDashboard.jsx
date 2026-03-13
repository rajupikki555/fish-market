import { useState } from "react";

export default function AdminDashboard() {

  const [fishList, setFishList] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const addFish = () => {

    const newFish = {
      id: Date.now(),
      name: name,
      price: price
    };

    setFishList([...fishList, newFish]);

    setName("");
    setPrice("");
  };

  const deleteFish = (id) => {
    setFishList(fishList.filter((fish) => fish.id !== id));
  };

  return (

    <div style={{ padding: 20 }}>

      <h2>Admin Dashboard</h2>

      <h3>Add Fish Product</h3>

      <input
        placeholder="Fish Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={addFish}>
        Add Fish
      </button>

      <hr />

      <h3>Fish Products</h3>

      {fishList.map((fish) => (

        <div key={fish.id} style={{ marginBottom: 10 }}>

          {fish.name} - ₹{fish.price}

          <button
            style={{ marginLeft: 10 }}
            onClick={() => deleteFish(fish.id)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>

  );
}