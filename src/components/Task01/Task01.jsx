import React, { useState, useEffect } from "react";
import "./Task01.css";

export default function Task01() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    role: "",
    skills: [],
    country: "",
  });

  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [users, setUsers] = useState([]);

  // For search, filter, sorting
  const [filterType, setFilterType] = useState("");
  const [filterValue, setFilterValue] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
  const [filteredUsers, setFilteredUsers] = useState([]);

  useEffect(() => {
    validateForm();
  }, [formData]);

  useEffect(() => {
    setFilteredUsers(users);
  }, [users]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => {
        const updatedSkills = checked
          ? [...prev.skills, value]
          : prev.skills.filter((skill) => skill !== value);
        return { ...prev, skills: updatedSkills };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validateForm = () => {
    let newErrors = {};

    if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters long.";
    }

    const ageNum = parseInt(formData.age);
    if (!ageNum || ageNum < 18 || ageNum > 100) {
      newErrors.age = "Age must be between 18 and 100.";
    }

    if (formData.skills.length === 0) {
      newErrors.skills = "Select at least one skill.";
    }

    setErrors(newErrors);
    setIsFormValid(Object.keys(newErrors).length === 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    const newUser = { ...formData };
    setUsers((prev) => [...prev, newUser]);

    setFormData({
      name: "",
      age: "",
      gender: "",
      role: "",
      skills: [],
      country: "",
    });
  };

  const handleSearch = () => {
    if (!filterType || !filterValue.trim()) {
      setFilteredUsers(users);
      return;
    }

    let result = [];

    if (filterType === "Name") {
      result = users.filter((user) =>
        user.name.toLowerCase().includes(filterValue.toLowerCase())
      );
    } else if (filterType === "Role") {
      result = users.filter(
        (user) => user.role.toLowerCase() === filterValue.toLowerCase()
      );
    } else if (filterType === "Skill") {
      result = users.filter((user) =>
        user.skills.some((s) =>
          s.toLowerCase().includes(filterValue.toLowerCase())
        )
      );
    }

    setFilteredUsers(result);
  };

  const clearFilters = () => {
    setFilterType("");
    setFilterValue("");
    setFilteredUsers(users);
    setSortConfig({ key: "", direction: "" });
  };

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });

    const sorted = [...filteredUsers].sort((a, b) => {
      const aValue = a[key].toString().toLowerCase();
      const bValue = b[key].toString().toLowerCase();
      if (aValue < bValue) return direction === "asc" ? -1 : 1;
      if (aValue > bValue) return direction === "asc" ? 1 : -1;
      return 0;
    });
    setFilteredUsers(sorted);
  };

  return (
    <div className="container">
      <h2>Form</h2>

      {/* ---------------- FORM ---------------- */}
      <form onSubmit={handleSubmit} className="form-section">
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={errors.name ? "input-error" : ""}
        />
        {errors.name && <p className="error-text">{errors.name}</p>}

        <label>Age:</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          className={errors.age ? "input-error" : ""}
        />
        {errors.age && <p className="error-text">{errors.age}</p>}

        <label>Gender:</label>
        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option value="">-- Select Gender --</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <label>Role:</label>
        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="">-- Select Role --</option>
          <option value="Admin">Admin</option>
          <option value="Normal">Normal</option>
        </select>

        <label>Skills:</label>
        <div className="skills-group">
          {["React", "Node", "Python"].map((skill) => (
            <label key={skill}>
              <input
                type="checkbox"
                name="skills"
                value={skill}
                checked={formData.skills.includes(skill)}
                onChange={handleChange}
              />{" "}
              {skill}
            </label>
          ))}
        </div>
        {errors.skills && <p className="error-text">{errors.skills}</p>}

        <label>Country:</label>
        <select name="country" value={formData.country} onChange={handleChange}>
          <option value="">-- Select Country --</option>
          <option value="Pakistan">Pakistan</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
        </select>

        <button type="submit" disabled={!isFormValid}>
          Add User
        </button>
      </form>

      {/* ---------------- DYNAMIC SEARCH SECTION ---------------- */}
      <div className="filter-section">
        <select
          value={filterType}
          onChange={(e) => {
            setFilterType(e.target.value);
            setFilterValue("");
          }}
        >
          <option value="">Select Filter Type</option>
          <option value="Name">Search by Name</option>
          <option value="Role">Search by Role</option>
          <option value="Skill">Search by Skill</option>
        </select>

        {filterType && (
          <>
            <input
              type="text"
              placeholder={`Enter ${filterType}...`}
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
            />
            <button onClick={handleSearch}>Search</button>
          </>
        )}

        <button onClick={clearFilters} className="clear-btn">
          Clear Filters
        </button>
      </div>

      {/* ---------------- TABLE ---------------- */}
      <table className="user-table">
        <thead>
          <tr>
            <th onClick={() => requestSort("name")}>Name</th>
            <th onClick={() => requestSort("age")}>Age</th>
            <th>Gender</th>
            <th>Role</th>
            <th>Skills</th>
            <th>Country</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No records found.
              </td>
            </tr>
          ) : (
            filteredUsers.map((user, index) => (
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.gender}</td>
                <td>{user.role}</td>
                <td>{user.skills.join(", ")}</td>
                <td>{user.country}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
