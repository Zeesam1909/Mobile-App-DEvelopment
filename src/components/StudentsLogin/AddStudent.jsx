import React, { useState } from "react";

export default function AddStudent({ onAdd }) {
  const [reg, setReg] = useState("");
  const [name, setName] = useState("");
  const [className, setClassName] = useState("9th");
  const [section, setSection] = useState("A");
  const [parent, setParent] = useState("");
  const [contact, setContact] = useState("");

  return (
    <div className="card">
      <h2>Add Student</h2>

      <input placeholder="Reg No" onChange={(e) => setReg(e.target.value)} />
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />

      <select onChange={(e) => setClassName(e.target.value)}>
        <option>9th</option>
        <option>10th</option>
      </select>

      <select onChange={(e) => setSection(e.target.value)}>
        <option>A</option>
        <option>B</option>
        <option>C</option>
      </select>

      <input placeholder="Parent Name" onChange={(e) => setParent(e.target.value)} />
      <input placeholder="Contact" onChange={(e) => setContact(e.target.value)} />

      <button
        onClick={() =>
          onAdd({ reg, name, className, section, parent, contact })
        }
      >
        Add
      </button>
    </div>
  );
}
