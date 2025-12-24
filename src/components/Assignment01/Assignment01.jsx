import React, { useState } from "react";
import "./Assignment01.css";

export default function ParkingApp() {
  const [regNum, setRegNum] = useState("");
  const [vehicleType, setVehicleType] = useState("Car");
  const [vehicles, setVehicles] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [totalEarnings, setTotalEarnings] = useState(0);

  // Handle Park In
  const handleParkIn = () => {
    if (!regNum.trim()) {
      alert("Enter registration number");
      return;
    }

    // Check duplicate
    if (vehicles.some(v => v.reg.toLowerCase() === regNum.toLowerCase())) {
      alert("Vehicle already parked in!");
      return;
    }

    const newVehicle = {
      reg: regNum,
      type: vehicleType,
      time: new Date().toLocaleTimeString(),
    };

    setVehicles([...vehicles, newVehicle]);
    setRegNum(""); // clear input
  };

  // Handle Park Out
  const handleParkOut = (reg) => {
    const vehicle = vehicles.find(v => v.reg === reg);
    if (!vehicle) return;

    const earnings = vehicle.type === "Car" ? 100 : 50;
    setTotalEarnings(totalEarnings + earnings);

    // Remove from list
    setVehicles(vehicles.filter(v => v.reg !== reg));
  };

  // Filtered vehicles
  const filtered = vehicles.filter(v =>
    v.reg.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🚗 Parking Application</h1>
      <h2>Total Earnings: Rs. {totalEarnings}</h2>

      <div className="card">
        <input
          type="text"
          placeholder="Enter registration number"
          value={regNum}
          onChange={(e) => setRegNum(e.target.value)}
        />

        <div className="radio-group">
          <label>
            <input
              type="radio"
              value="Car"
              checked={vehicleType === "Car"}
              onChange={(e) => setVehicleType(e.target.value)}
            />
            Car
          </label>
          <label>
            <input
              type="radio"
              value="Bike"
              checked={vehicleType === "Bike"}
              onChange={(e) => setVehicleType(e.target.value)}
            />
            Bike
          </label>
        </div>

        <button onClick={handleParkIn}>Park In</button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by registration number"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <div className="list">
        {filtered.length === 0 ? (
          <p>No vehicles parked</p>
        ) : (
          filtered.map((v, i) => (
            <div key={i} className="vehicle-card">
              <span>
                {v.type === "Car" ? "🚘" : "🏍"} {v.reg}
              </span>
              <button onClick={() => handleParkOut(v.reg)}>Park Out</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}