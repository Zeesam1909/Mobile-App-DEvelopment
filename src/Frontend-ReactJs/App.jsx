import React, { useState, useEffect } from "react";

export default function App() {
  const [mobiles, setMobiles] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const loadMobiles = () => {
    fetch("http://localhost:5000/api/mobiles")
      .then(res => res.json())
      .then(data => setMobiles(data));
  };

  useEffect(() => { loadMobiles(); }, []);

  const addMobile = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/mobiles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price })
    });
    setName(""); setPrice("");
    loadMobiles();
  };

  const deleteMobile = async (id) => {
    await fetch(`http://localhost:5000/api/mobiles/${id}`, { method: "DELETE" });
    setMobiles(mobiles.filter(m => m.Id !== id));
  };

  return (
    <div>
      <h2>Simple Mobile App</h2>

      <form onSubmit={addMobile}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} required />
        <button>Add</button>
      </form>

      <hr />

      {mobiles.map(m => (
        <div key={m.Id}>
          <b>{m.Name}</b> - {m.Price} <button onClick={() => deleteMobile(m.Id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
