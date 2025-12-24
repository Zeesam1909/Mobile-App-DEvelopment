import React, { useState } from "react";
import db from "./db";
import "./App.css";

function App() {
  const [mode, setMode] = useState("login"); // login | welcome | signup | student
  const [loggedInUser, setLoggedInUser] = useState(null);

  // HARD CODED ADMIN LOGIN
  const ADMIN_EMAIL = "admin@gmail.com";
  const ADMIN_PASSWORD = "admin123";

  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  // LOGIN FUNCTION (Hard Coded Admin)
  const handleLogin = (e) => {
    e.preventDefault();

    if (
      loginData.email === ADMIN_EMAIL &&
      loginData.password === ADMIN_PASSWORD
    ) {
      setLoggedInUser({ fullName: "Admin", type: "Admin" });
      setMode("welcome");
    } else {
      alert("Invalid Credentials!");
    }
  };

  // SIGNUP FORM DATA
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    type: "",
    contact: "",
    address: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // SIGNUP VALIDATION
  const validate = () => {
    let errors = {};

    if (!formData.fullName.trim()) errors.fullName = "Full Name Required";
    if (!formData.email.trim()) errors.email = "Email Required";
    if (!formData.password.trim()) errors.password = "Password Required";
    if (formData.password !== formData.confirmPassword)
      errors.confirmPassword = "Passwords do not match";
    if (!formData.type.trim()) errors.type = "Select Type";

    return errors;
  };

  // SIGNUP SUBMIT
  const handleSignUp = async (e) => {
    e.preventDefault();

    const errors = validate();
    if (Object.keys(errors).length !== 0) {
      alert("Please fix form errors!");
      return;
    }

    try {
      await db.users.add(formData);
      alert("Account Created!");
      setMode("login");
    } catch (err) {
      console.log(err);
    }
  };

  // STUDENT FORM
  const [studentData, setStudentData] = useState({
    regNo: "",
    name: "",
    parentname: "",
    class: "",
    section: "",
    contact: "",
  });

  const handleStudentChange = (e) => {
    const { name, value } = e.target;
    setStudentData({ ...studentData, [name]: value });
  };

  // CLASS-WISE SECTIONS
  const sections = {
    SE: ["SE-A", "SE-B"],
    GC: ["GC-A", "GC-B", "GC-C"],
    AI: ["AI-A", "AI-B"],
  };

  return (
    <div className="container">

      {/* ========== LOGIN FORM ========== */}
      {mode === "login" && (
        <form className="signup-form" onSubmit={handleLogin}>
          <h2>Admin Login</h2>

          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={loginData.email}
            onChange={handleLoginChange}
          />

          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={loginData.password}
            onChange={handleLoginChange}
          />

          <button type="submit">Login</button>
        </form>
      )}

      {/* ========== ADMIN DASHBOARD ========== */}
      {mode === "welcome" && loggedInUser && (
        <div className="welcome-screen">
          <h2>WELCOME, ADMIN!</h2>

          <button type="button" onClick={() => setMode("student")}>
            Add Student
          </button>
          <br />
          <button type="button" onClick={() => setMode("signup")}>
            Create Account
          </button>
        </div>
      )}

      {/* ========== SIGNUP FORM ========== */}
      {mode === "signup" && (
        <form className="signup-form" onSubmit={handleSignUp}>
          <h2>Create Account</h2>

          <label>Full Name:</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
          />

          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />

          <label>Confirm Password:</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          <label>Type:</label>
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="">-- Select --</option>
            <option value="Teacher">Teacher</option>
            <option value="Student">Student</option>
          </select>

          <label>Contact:</label>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
          />

          <label>Address:</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />

          <button type="submit">Create Account</button>
        </form>
      )}

      {/* ========== ADD STUDENT FORM ========== */}
      {mode === "student" && (
        <form className="addstudent-form">
          <h2>Add Student</h2>

          <label>Registration No:</label>
          <input
            type="text"
            name="regNo"
            value={studentData.regNo}
            onChange={handleStudentChange}
          />

          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={studentData.name}
            onChange={handleStudentChange}
          />

          <label>Class:</label>
          <select name="class" value={studentData.class} onChange={handleStudentChange}>
            <option value="">-- Select --</option>
            <option value="SE">SE</option>
            <option value="GC">GC</option>
            <option value="AI">AI</option>
          </select>

          <label>Section:</label>
          <select
            name="section"
            value={studentData.section}
            onChange={handleStudentChange}
          >
            <option value="">-- Select --</option>
            {sections[studentData.class]?.map((sec) => (
              <option key={sec} value={sec}>
                {sec}
              </option>
            ))}
          </select>

          <label>Parent Name:</label>
          <input
            type="text"
            name="parentname"
            value={studentData.parentname}
            onChange={handleStudentChange}
          />

          <label>Contact:</label>
          <input
            type="text"
            name="contact"
            value={studentData.contact}
            onChange={handleStudentChange}
          />

          <button>Add Student</button>
        </form>
      )}
    </div>
  );
}

export default App;

