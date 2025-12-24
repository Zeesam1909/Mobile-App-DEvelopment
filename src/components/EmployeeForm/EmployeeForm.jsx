import React, { useState } from "react";
import "./EmployeeForm.css";

export default function EmployeeForm() {
  // Country list
  const countries = [
    { code: "92", name: "Pakistan" },
    { code: "91", name: "India" },
    { code: "1", name: "United States" },
  ];

  // City list
  const cities = [
    { code: "44000", name: "Islamabad", countryCode: "92", divisions: ["Capital"] },
    { code: "54000", name: "Lahore", countryCode: "92", divisions: ["Punjab", "Central Punjab"] },
    { code: "110001", name: "Delhi", countryCode: "91", divisions: ["Delhi NCR"] },
    { code: "400001", name: "Mumbai", countryCode: "91", divisions: ["Maharashtra", "Western India"] },
    { code: "10001", name: "New York", countryCode: "1", divisions: ["New York State", "East Coast"] },
    { code: "90001", name: "Los Angeles", countryCode: "1", divisions: ["California", "West Coast"] },
  ];

  // Default form data
  const defaultForm = {
    name: "",
    age: "",
    gender: "Male",
    salary: "",
    experience: "",
    country: "",
    city: "",
    division: "",
    agree: false,
  };

  const [formData, setFormData] = useState(defaultForm);
  const [records, setRecords] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // New: sorting state
  const [sortOrder, setSortOrder] = useState("asc");

  // Handle field changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "country") {
      setFormData({ ...formData, country: value, city: "", division: "" });
      return;
    }

    if (name === "city") {
      setFormData({ ...formData, city: value, division: "" });
      return;
    }

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Filtered cities
  const filteredCities = cities.filter((c) => c.countryCode === formData.country);
  const selectedCity = cities.find((c) => c.code === formData.city);
  const filteredDivisions = selectedCity ? selectedCity.divisions : [];

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.agree) {
      alert("Please agree to the terms before submitting.");
      return;
    }

    if (editIndex !== null) {
      const updated = [...records];
      updated[editIndex] = formData;
      setRecords(updated);
      setEditIndex(null);
    } else {
      setRecords([...records, formData]);
    }

    setFormData(defaultForm);
  };

  const handleEdit = (index) => {
    setFormData(records[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      const updated = records.filter((_, i) => i !== index);
      setRecords(updated);
      if (editIndex === index) {
        setEditIndex(null);
        setFormData(defaultForm);
      }
    }
  };

  const handleCancel = () => {
    setEditIndex(null);
    setFormData(defaultForm);
  };

  // 🔽 Sorting function
  const handleSortBySalary = () => {
    const sorted = [...records].sort((a, b) =>
      sortOrder === "asc"
        ? Number(a.salary) - Number(b.salary)
        : Number(b.salary) - Number(a.salary)
    );
    setRecords(sorted);
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  return (
    <div className="container">
      <h2>Employee Form</h2>

      <form onSubmit={handleSubmit} className="form-box">
        {/* === Name === */}
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* === Age === */}
        <div className="form-group">
          <label>Age:</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>

        {/* === Gender === */}
        <div className="form-group">
          <label>Gender:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={formData.gender === "Male"}
                onChange={handleChange}
              />{" "}
              Male
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={formData.gender === "Female"}
                onChange={handleChange}
              />{" "}
              Female
            </label>
          </div>
        </div>

        {/* === Salary === */}
        <div className="form-group">
          <label>Salary:</label>
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="Enter monthly salary"
            required
          />
        </div>

        {/* === Experience === */}
        <div className="form-group">
          <label>Experience (years):</label>
          <input
            type="number"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
          />
        </div>

        {/* === Country === */}
        <div className="form-group">
          <label>Country:</label>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
          >
            <option value="">-- Select Country --</option>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* === City === */}
        <div className="form-group">
          <label>City:</label>
          <select
            name="city"
            value={formData.city}
            onChange={handleChange}
            disabled={!formData.country}
          >
            <option value="">-- Select City --</option>
            {filteredCities.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* === Division === */}
        <div className="form-group">
          <label>Division:</label>
          <select
            name="division"
            value={formData.division}
            onChange={handleChange}
            disabled={!formData.city}
          >
            <option value="">-- Select Division --</option>
            {filteredDivisions.map((d, index) => (
              <option key={index} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* === Terms Checkbox === */}
        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
            />{" "}
            I agree to the terms and conditions
          </label>
        </div>

        {/* === Buttons === */}
        <button type="submit" className="btn-primary">
          {editIndex !== null ? "Update Record" : "Add Record"}
        </button>

        {editIndex !== null && (
          <button type="button" className="btn-cancel" onClick={handleCancel}>
            Cancel Edit
          </button>
        )}
      </form>

      {/* === Employee Records Table === */}
      <h3>Employee Records</h3>
      {records.length === 0 ? (
        <p>No records yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th onClick={handleSortBySalary} style={{ cursor: "pointer" }}>
                Salary {sortOrder === "asc" ? "▲" : "▼"}
              </th>
              <th>Experience</th>
              <th>Country</th>
              <th>City</th>
              <th>Division</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, i) => (
              <tr key={i}>
                <td>{r.name}</td>
                <td>{r.age}</td>
                <td>{r.gender}</td>
                <td>{r.salary}</td>
                <td>{r.experience} yrs</td>
                <td>{countries.find((c) => c.code === r.country)?.name}</td>
                <td>{cities.find((c) => c.code === r.city)?.name}</td>
                <td>{r.division}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(i)}>
                    Edit
                  </button>
                  <button className="btn-delete" onClick={() => handleDelete(i)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
