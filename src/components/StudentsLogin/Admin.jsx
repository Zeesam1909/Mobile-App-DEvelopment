import React from "react";

export default function Admin({ goAdd, students }) {
  return (
    <div className="card">
      <h2>Admin Side</h2>
      <button onClick={goAdd}>Add Student</button>

      <h3>All Students</h3>
      {students.length === 0 && <p>No students added yet.</p>}

      {students.map((s, i) => (
        <div key={i} className="studentBox">
          {s.reg} - {s.name} - {s.className} - {s.section}
        </div>
      ))}
    </div>
  );
}

