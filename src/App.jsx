// // // // // // // import { useState, useEffect } from "react";
// // // // // // // import Dexie from "dexie";

// // // // // // // // Create IndexedDB
// // // // // // // const db = new Dexie("StudentsDB");
// // // // // // // db.version(1).stores({
// // // // // // //   students: "++id,name,section,cgpa,age",
// // // // // // // });

// // // // // // // function App() {
// // // // // // //   const [name, setName] = useState("");
// // // // // // //   const [section, setSection] = useState("");
// // // // // // //   const [cgpa, setCgpa] = useState("");
// // // // // // //   const [age, setAge] = useState("");
// // // // // // //   const [students, setStudents] = useState([]);

// // // // // // //   useEffect(() => {
// // // // // // //     loadData();
// // // // // // //   }, []);

// // // // // // //   async function loadData() {
// // // // // // //     const all = await db.students.toArray();
// // // // // // //     setStudents(all);
// // // // // // //   }

// // // // // // //   async function saveStudent(e) {
// // // // // // //     e.preventDefault();

// // // // // // //     if (!name || !section || !cgpa || !age) {
// // // // // // //       alert("Please fill all fields");
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     await db.students.add({
// // // // // // //       name,
// // // // // // //       section,
// // // // // // //       cgpa: parseFloat(cgpa),
// // // // // // //       age: parseInt(age),
// // // // // // //     });

// // // // // // //     setName("");
// // // // // // //     setSection("");
// // // // // // //     setCgpa("");
// // // // // // //     setAge("");
// // // // // // //     loadData();
// // // // // // //   }

// // // // // // //   async function deleteStudent(id) {
// // // // // // //     await db.students.delete(id);
// // // // // // //     loadData();
// // // // // // //   }

// // // // // // //   // =============================
// // // // // // //   // CALCULATIONS
// // // // // // //   // =============================

// // // // // // //   // Average CGPA
// // // // // // //   const avgCgpa =
// // // // // // //     students.length === 0
// // // // // // //       ? 0
// // // // // // //       : students.reduce((a, b) => a + b.cgpa, 0) / students.length;

// // // // // // //   // Average Age
// // // // // // //   const avgAge =
// // // // // // //     students.length === 0
// // // // // // //       ? 0
// // // // // // //       : students.reduce((a, b) => a + b.age, 0) / students.length;

// // // // // // //   return (
// // // // // // //     <div style={{ margin: "40px" }}>
// // // // // // //       <h1>Student Form</h1>

// // // // // // //       <form onSubmit={saveStudent} style={{ marginBottom: "20px" }}>
// // // // // // //         <input
// // // // // // //           type="text"
// // // // // // //           placeholder="Student Name"
// // // // // // //           value={name}
// // // // // // //           onChange={(e) => setName(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           type="text"
// // // // // // //           placeholder="Section"
// // // // // // //           value={section}
// // // // // // //           onChange={(e) => setSection(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           type="number"
// // // // // // //           placeholder="CGPA"
// // // // // // //           value={cgpa}
// // // // // // //           onChange={(e) => setCgpa(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //           step="0.01"
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           type="number"
// // // // // // //           placeholder="Age"
// // // // // // //           value={age}
// // // // // // //           onChange={(e) => setAge(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //         />

// // // // // // //         <button type="submit" style={{ padding: "8px 20px" }}>
// // // // // // //           Save
// // // // // // //         </button>
// // // // // // //       </form>

// // // // // // //       <h3>Average CGPA: {avgCgpa.toFixed(2)}</h3>
// // // // // // //       <h3>Average Age: {avgAge.toFixed(2)}</h3>

// // // // // // //       <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
// // // // // // //         <thead>
// // // // // // //           <tr>
// // // // // // //             <th>#</th>
// // // // // // //             <th>Name</th>
// // // // // // //             <th>Section</th>
// // // // // // //             <th>CGPA</th>
// // // // // // //             <th>Age</th>
// // // // // // //             <th>Delete</th>
// // // // // // //           </tr>
// // // // // // //         </thead>

// // // // // // //         <tbody>
// // // // // // //           {students.map((s, index) => (
// // // // // // //             <tr key={s.id}>
// // // // // // //               <td>{index + 1}</td>
// // // // // // //               <td>{s.name}</td>
// // // // // // //               <td>{s.section}</td>
// // // // // // //               <td>{s.cgpa}</td>
// // // // // // //               <td>{s.age}</td>
// // // // // // //               <td>
// // // // // // //                 <button onClick={() => deleteStudent(s.id)}>Delete</button>
// // // // // // //               </td>
// // // // // // //             </tr>
// // // // // // //           ))}

// // // // // // //           {students.length === 0 && (
// // // // // // //             <tr>
// // // // // // //               <td colSpan="6">No records found</td>
// // // // // // //             </tr>
// // // // // // //           )}
// // // // // // //         </tbody>
// // // // // // //       </table>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // export default App;




// // // // // // // import { useState, useEffect } from "react";
// // // // // // // import Dexie from "dexie";

// // // // // // // // Create IndexedDB
// // // // // // // const db = new Dexie("StudentsDB");
// // // // // // // db.version(1).stores({
// // // // // // //   students: "++id,name,section,cgpa,age",
// // // // // // // });

// // // // // // // function App() {
// // // // // // //   const [name, setName] = useState("");
// // // // // // //   const [section, setSection] = useState("");
// // // // // // //   const [cgpa, setCgpa] = useState("");
// // // // // // //   const [age, setAge] = useState("");
// // // // // // //   const [students, setStudents] = useState([]);

// // // // // // //   const [showTable, setShowTable] = useState(false); // NEW STATE

// // // // // // //   async function loadData() {
// // // // // // //     const all = await db.students.toArray();
// // // // // // //     setStudents(all);
// // // // // // //   }

// // // // // // //   // SAVE BUTTON FUNCTION
// // // // // // //   async function saveStudent(e) {
// // // // // // //     e.preventDefault();

// // // // // // //     if (!name || !section || !cgpa || !age) {
// // // // // // //       alert("Please fill all fields");
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     await db.students.add({
// // // // // // //       name,
// // // // // // //       section,
// // // // // // //       cgpa: parseFloat(cgpa),
// // // // // // //       age: parseInt(age),
// // // // // // //     });

// // // // // // //     setName("");
// // // // // // //     setSection("");
// // // // // // //     setCgpa("");
// // // // // // //     setAge("");

// // // // // // //     alert("Student Saved Successfully!");
// // // // // // //   }

// // // // // // //   // VIEW BUTTON FUNCTION
// // // // // // //   async function handleView() {
// // // // // // //     await loadData();
// // // // // // //     setShowTable(true);
// // // // // // //   }

// // // // // // //   async function deleteStudent(id) {
// // // // // // //     await db.students.delete(id);
// // // // // // //     loadData();
// // // // // // //   }

// // // // // // //   // CALCULATIONS
// // // // // // //   const avgCgpa =
// // // // // // //     students.length === 0
// // // // // // //       ? 0
// // // // // // //       : students.reduce((a, b) => a + b.cgpa, 0) / students.length;

// // // // // // //   const avgAge =
// // // // // // //     students.length === 0
// // // // // // //       ? 0
// // // // // // //       : students.reduce((a, b) => a + b.age, 0) / students.length;

// // // // // // //   return (
// // // // // // //     <div style={{ margin: "40px" }}>
// // // // // // //       <h1>Student Form</h1>

// // // // // // //       {/* --- FORM --- */}
// // // // // // //       <form style={{ marginBottom: "20px" }}>
// // // // // // //         <input
// // // // // // //           type="text"
// // // // // // //           placeholder="Student Name"
// // // // // // //           value={name}
// // // // // // //           onChange={(e) => setName(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           type="text"
// // // // // // //           placeholder="Section"
// // // // // // //           value={section}
// // // // // // //           onChange={(e) => setSection(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           type="number"
// // // // // // //           placeholder="CGPA"
// // // // // // //           value={cgpa}
// // // // // // //           onChange={(e) => setCgpa(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //           step="0.01"
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           type="number"
// // // // // // //           placeholder="Age"
// // // // // // //           value={age}
// // // // // // //           onChange={(e) => setAge(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //         />

// // // // // // //         {/* SAVE BUTTON */}
// // // // // // //         <button
// // // // // // //           onClick={saveStudent}
// // // // // // //           style={{ padding: "8px 20px", marginRight: "10px" }}
// // // // // // //         >
// // // // // // //           Save
// // // // // // //         </button>

// // // // // // //         {/* VIEW BUTTON */}
// // // // // // //         <button
// // // // // // //           type="button"
// // // // // // //           onClick={handleView}
// // // // // // //           style={{ padding: "8px 20px" }}
// // // // // // //         >
// // // // // // //           View
// // // // // // //         </button>
// // // // // // //       </form>

// // // // // // //       {/* SHOW TABLE ONLY WHEN VIEW CLICKED */}
// // // // // // //       {showTable && (
// // // // // // //         <>
// // // // // // //           <h3>Average CGPA: {avgCgpa.toFixed(2)}</h3>
// // // // // // //           <h3>Average Age: {avgAge.toFixed(2)}</h3>

// // // // // // //           <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
// // // // // // //             <thead>
// // // // // // //               <tr>
// // // // // // //                 <th>#</th>
// // // // // // //                 <th>Name</th>
// // // // // // //                 <th>Section</th>
// // // // // // //                 <th>CGPA</th>
// // // // // // //                 <th>Age</th>
// // // // // // //                 <th>Delete</th>
// // // // // // //               </tr>
// // // // // // //             </thead>

// // // // // // //             <tbody>
// // // // // // //               {students.map((s, index) => (
// // // // // // //                 <tr key={s.id}>
// // // // // // //                   <td>{index + 1}</td>
// // // // // // //                   <td>{s.name}</td>
// // // // // // //                   <td>{s.section}</td>
// // // // // // //                   <td>{s.cgpa}</td>
// // // // // // //                   <td>{s.age}</td>
// // // // // // //                   <td>
// // // // // // //                     <button onClick={() => deleteStudent(s.id)}>Delete</button>
// // // // // // //                   </td>
// // // // // // //                 </tr>
// // // // // // //               ))}

// // // // // // //               {students.length === 0 && (
// // // // // // //                 <tr>
// // // // // // //                   <td colSpan="6">No records found</td>
// // // // // // //                 </tr>
// // // // // // //               )}
// // // // // // //             </tbody>
// // // // // // //           </table>
// // // // // // //         </>
// // // // // // //       )}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // export default App;







// // // // // // // import { useState } from "react";
// // // // // // // import Dexie from "dexie";

// // // // // // // // Create IndexedDB
// // // // // // // const db = new Dexie("StudentsDB");
// // // // // // // db.version(1).stores({
// // // // // // //   students: "++id,name,section,cgpa,age",
// // // // // // // });

// // // // // // // function App() {
// // // // // // //   const [name, setName] = useState("");
// // // // // // //   const [section, setSection] = useState("");
// // // // // // //   const [cgpa, setCgpa] = useState("");
// // // // // // //   const [age, setAge] = useState("");
// // // // // // //   const [students, setStudents] = useState([]);
// // // // // // //   const [showTable, setShowTable] = useState(false);

// // // // // // //   // SAVE STUDENT
// // // // // // //   const saveStudent = async (e) => {
// // // // // // //     e.preventDefault();
// // // // // // //     if (!name || !section || !cgpa || !age) {
// // // // // // //       alert("Please fill all fields");
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     await db.students.add({
// // // // // // //       name,
// // // // // // //       section,
// // // // // // //       cgpa: parseFloat(cgpa),
// // // // // // //       age: parseInt(age),
// // // // // // //     });

// // // // // // //     setName("");
// // // // // // //     setSection("");
// // // // // // //     setCgpa("");
// // // // // // //     setAge("");

// // // // // // //     alert("Student saved successfully!");
// // // // // // //   };

// // // // // // //   // VIEW STUDENTS
// // // // // // //   const handleView = async () => {
// // // // // // //     const all = await db.students.toArray();
// // // // // // //     setStudents(all);
// // // // // // //     setShowTable(true);
// // // // // // //   };

// // // // // // //   // DELETE STUDENT
// // // // // // //   const deleteStudent = async (id) => {
// // // // // // //     await db.students.delete(id);
// // // // // // //     const all = await db.students.toArray();
// // // // // // //     setStudents(all);
// // // // // // //   };

// // // // // // //   // CALCULATIONS
// // // // // // //   const avgCgpa =
// // // // // // //     students.length === 0
// // // // // // //       ? 0
// // // // // // //       : students.reduce((sum, s) => sum + s.cgpa, 0) / students.length;

// // // // // // //   const avgAge =
// // // // // // //     students.length === 0
// // // // // // //       ? 0
// // // // // // //       : students.reduce((sum, s) => sum + s.age, 0) / students.length;

// // // // // // //   return (
// // // // // // //     <div style={{ margin: "40px", fontFamily: "Arial, sans-serif" }}>
// // // // // // //       <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Student Form</h1>

// // // // // // //       {/* FORM */}
// // // // // // //       <form style={{ marginBottom: "20px" }}>
// // // // // // //         <input
// // // // // // //           type="text"
// // // // // // //           placeholder="Student Name"
// // // // // // //           value={name}
// // // // // // //           onChange={(e) => setName(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           type="text"
// // // // // // //           placeholder="Section"
// // // // // // //           value={section}
// // // // // // //           onChange={(e) => setSection(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           type="number"
// // // // // // //           placeholder="CGPA"
// // // // // // //           value={cgpa}
// // // // // // //           onChange={(e) => setCgpa(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //           step="0.01"
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           type="number"
// // // // // // //           placeholder="Age"
// // // // // // //           value={age}
// // // // // // //           onChange={(e) => setAge(e.target.value)}
// // // // // // //           style={{ padding: "8px", marginRight: "10px" }}
// // // // // // //         />

// // // // // // //         <button
// // // // // // //           onClick={saveStudent}
// // // // // // //           style={{ padding: "8px 20px", marginRight: "10px", cursor: "pointer" }}
// // // // // // //         >
// // // // // // //           Save
// // // // // // //         </button>

// // // // // // //         <button
// // // // // // //           type="button"
// // // // // // //           onClick={handleView}
// // // // // // //           style={{ padding: "8px 20px", cursor: "pointer" }}
// // // // // // //         >
// // // // // // //           View
// // // // // // //         </button>
// // // // // // //       </form>

// // // // // // //       {/* TABLE */}
// // // // // // //       {showTable && (
// // // // // // //         <>
// // // // // // //           <div style={{ marginBottom: "20px" }}>
// // // // // // //             <h3>Average CGPA: {avgCgpa.toFixed(2)}</h3>
// // // // // // //             <h3>Average Age: {avgAge.toFixed(2)}</h3>
// // // // // // //           </div>

// // // // // // //           <table
// // // // // // //             border="1"
// // // // // // //             cellPadding="10"
// // // // // // //             style={{ width: "100%", borderCollapse: "collapse" }}
// // // // // // //           >
// // // // // // //             <thead style={{ background: "#1976d2", color: "#fff" }}>
// // // // // // //               <tr>
// // // // // // //                 <th>#</th>
// // // // // // //                 <th>Name</th>
// // // // // // //                 <th>Section</th>
// // // // // // //                 <th>CGPA</th>
// // // // // // //                 <th>Age</th>
// // // // // // //                 <th>Delete</th>
// // // // // // //               </tr>
// // // // // // //             </thead>

// // // // // // //             <tbody>
// // // // // // //               {students.map((s, index) => (
// // // // // // //                 <tr key={s.id} style={{ textAlign: "center" }}>
// // // // // // //                   <td>{index + 1}</td>
// // // // // // //                   <td>{s.name}</td>
// // // // // // //                   <td>{s.section}</td>
// // // // // // //                   <td>{s.cgpa}</td>
// // // // // // //                   <td>{s.age}</td>
// // // // // // //                   <td>
// // // // // // //                     <button
// // // // // // //                       onClick={() => deleteStudent(s.id)}
// // // // // // //                       style={{
// // // // // // //                         background: "#f44336",
// // // // // // //                         color: "#fff",
// // // // // // //                         border: "none",
// // // // // // //                         padding: "5px 10px",
// // // // // // //                         cursor: "pointer",
// // // // // // //                         borderRadius: "4px",
// // // // // // //                       }}
// // // // // // //                     >
// // // // // // //                       Delete
// // // // // // //                     </button>
// // // // // // //                   </td>
// // // // // // //                 </tr>
// // // // // // //               ))}

// // // // // // //               {students.length === 0 && (
// // // // // // //                 <tr>
// // // // // // //                   <td colSpan="6" style={{ textAlign: "center" }}>
// // // // // // //                     No records found
// // // // // // //                   </td>
// // // // // // //                 </tr>
// // // // // // //               )}
// // // // // // //             </tbody>
// // // // // // //           </table>
// // // // // // //         </>
// // // // // // //       )}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // export default App;




// // // // // // import { useState } from "react";
// // // // // // import { db } from "./db";

// // // // // // function App() {
// // // // // //   const [name, setName] = useState("");
// // // // // //   const [age, setAge] = useState("");
// // // // // //   const [cgpa, setCgpa] = useState("");
// // // // // //   const [students, setStudents] = useState([]);
// // // // // //   const [avgAge, setAvgAge] = useState(0);
// // // // // //   const [avgCgpa, setAvgCgpa] = useState(0);

// // // // // //   // Save data to Dexie
// // // // // //   const saveStudent = async () => {
// // // // // //     if (!name || !age || !cgpa) {
// // // // // //       alert("All fields are required!");
// // // // // //       return;
// // // // // //     }

// // // // // //     await db.students.add({
// // // // // //       name,
// // // // // //       age: parseInt(age),
// // // // // //       cgpa: parseFloat(cgpa)
// // // // // //     });

// // // // // //     alert("Saved!");

// // // // // //     setName("");
// // // // // //     setAge("");
// // // // // //     setCgpa("");
// // // // // //   };

// // // // // //   // View saved records
// // // // // //   const viewStudents = async () => {
// // // // // //     const data = await db.students.toArray();
// // // // // //     setStudents(data);

// // // // // //     if (data.length > 0) {
// // // // // //       let totalAge = 0;
// // // // // //       let totalCgpa = 0;

// // // // // //       data.forEach((s) => {
// // // // // //         totalAge += s.age;
// // // // // //         totalCgpa += s.cgpa;
// // // // // //       });

// // // // // //       setAvgAge((totalAge / data.length).toFixed(2));
// // // // // //       setAvgCgpa((totalCgpa / data.length).toFixed(2));
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div style={{ padding: "40px" }}>
// // // // // //       <h2>Student Form</h2>

// // // // // //       <label>Name: </label>
// // // // // //       <input value={name} onChange={(e) => setName(e.target.value)} />
// // // // // //       <br /><br />

// // // // // //       <label>Age: </label>
// // // // // //       <input
// // // // // //         type="number"
// // // // // //         value={age}
// // // // // //         onChange={(e) => setAge(e.target.value)}
// // // // // //       />
// // // // // //       <br /><br />

// // // // // //       <label>CGPA: </label>
// // // // // //       <input
// // // // // //         type="number"
// // // // // //         step="0.01"
// // // // // //         value={cgpa}
// // // // // //         onChange={(e) => setCgpa(e.target.value)}
// // // // // //       />
// // // // // //       <br /><br />

// // // // // //       <button onClick={saveStudent}>Save</button>
// // // // // //       &nbsp;&nbsp;
// // // // // //       <button onClick={viewStudents}>View</button>

// // // // // //       <h3>Average CGPA: {avgCgpa}</h3>
// // // // // //       <h3>Average Age: {avgAge}</h3>

// // // // // //       <hr />
// // // // // //       <h2>All Students</h2>

// // // // // //       {students.length === 0 ? (
// // // // // //         <p>No records found</p>
// // // // // //       ) : (
// // // // // //         <table border="1" cellPadding="10">
// // // // // //           <thead>
// // // // // //             <tr>
// // // // // //               <th>ID</th>
// // // // // //               <th>Name</th>
// // // // // //               <th>Age</th>
// // // // // //               <th>CGPA</th>
// // // // // //             </tr>
// // // // // //           </thead>
// // // // // //           <tbody>
// // // // // //             {students.map((s) => (
// // // // // //               <tr key={s.id}>
// // // // // //                 <td>{s.id}</td>
// // // // // //                 <td>{s.name}</td>
// // // // // //                 <td>{s.age}</td>
// // // // // //                 <td>{s.cgpa}</td>
// // // // // //               </tr>
// // // // // //             ))}
// // // // // //           </tbody>
// // // // // //         </table>
// // // // // //       )}
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // export default App;


// // // // // import { useState } from "react";
// // // // // import { db } from "./db";

// // // // // function App() {
// // // // //   const [name, setName] = useState("");
// // // // //   const [age, setAge] = useState("");
// // // // //   const [cgpa, setCgpa] = useState("");
// // // // //   const [students, setStudents] = useState([]);
// // // // //   const [avgAge, setAvgAge] = useState(0);
// // // // //   const [avgCgpa, setAvgCgpa] = useState(0);

// // // // //   // Save data to Dexie
// // // // //   const saveStudent = async () => {
// // // // //     if (!name || !age || !cgpa) {
// // // // //       alert("All fields are required!");
// // // // //       return;
// // // // //     }

// // // // //     await db.students.add({
// // // // //       name,
// // // // //       age: parseInt(age),
// // // // //       cgpa: parseFloat(cgpa)
// // // // //     });

// // // // //     alert("Saved!");

// // // // //     setName("");
// // // // //     setAge("");
// // // // //     setCgpa("");
// // // // //   };

// // // // //   // View saved records
// // // // //   const viewStudents = async () => {
// // // // //     const data = await db.students.toArray();
// // // // //     setStudents(data);

// // // // //     if (data.length > 0) {
// // // // //       let totalAge = 0;
// // // // //       let totalCgpa = 0;

// // // // //       data.forEach((s) => {
// // // // //         totalAge += s.age;
// // // // //         totalCgpa += s.cgpa;
// // // // //       });

// // // // //       setAvgAge((totalAge / data.length).toFixed(2));
// // // // //       setAvgCgpa((totalCgpa / data.length).toFixed(2));
// // // // //     } else {
// // // // //       setAvgAge(0);
// // // // //       setAvgCgpa(0);
// // // // //     }
// // // // //   };

// // // // //   // DELETE a student
// // // // //   const deleteStudent = async (id) => {
// // // // //     await db.students.delete(id);
// // // // //     // Refresh the list after deletion
// // // // //     viewStudents();
// // // // //   };

// // // // //   return (
// // // // //     <div style={{ padding: "40px" }}>
// // // // //       <h2>Student Form</h2>

// // // // //       <label>Name: </label>
// // // // //       <input value={name} onChange={(e) => setName(e.target.value)} />
// // // // //       <br /><br />

// // // // //       <label>Age: </label>
// // // // //       <input
// // // // //         type="number"
// // // // //         value={age}
// // // // //         onChange={(e) => setAge(e.target.value)}
// // // // //       />
// // // // //       <br /><br />

// // // // //       <label>CGPA: </label>
// // // // //       <input
// // // // //         type="number"
// // // // //         step="0.01"
// // // // //         value={cgpa}
// // // // //         onChange={(e) => setCgpa(e.target.value)}
// // // // //       />
// // // // //       <br /><br />

// // // // //       <button onClick={saveStudent}>Save</button>
// // // // //       &nbsp;&nbsp;
// // // // //       <button onClick={viewStudents}>View</button>

// // // // //       <h3>Average CGPA: {avgCgpa}</h3>
// // // // //       <h3>Average Age: {avgAge}</h3>

// // // // //       <hr />
// // // // //       <h2>All Students</h2>

// // // // //       {students.length === 0 ? (
// // // // //         <p>No records found</p>
// // // // //       ) : (
// // // // //         <table border="1" cellPadding="10">
// // // // //           <thead>
// // // // //             <tr>
// // // // //               <th>ID</th>
// // // // //               <th>Name</th>
// // // // //               <th>Age</th>
// // // // //               <th>CGPA</th>
// // // // //               <th>Delete</th>
// // // // //             </tr>
// // // // //           </thead>
// // // // //           <tbody>
// // // // //             {students.map((s) => (
// // // // //               <tr key={s.id}>
// // // // //                 <td>{s.id}</td>
// // // // //                 <td>{s.name}</td>
// // // // //                 <td>{s.age}</td>
// // // // //                 <td>{s.cgpa}</td>
// // // // //                 <td>
// // // // //                   <button
// // // // //                     onClick={() => deleteStudent(s.id)}
// // // // //                     style={{
// // // // //                       background: "#f44336",
// // // // //                       color: "#fff",
// // // // //                       border: "none",
// // // // //                       padding: "5px 10px",
// // // // //                       cursor: "pointer",
// // // // //                       borderRadius: "4px",
// // // // //                     }}
// // // // //                   >
// // // // //                     Delete
// // // // //                   </button>
// // // // //                 </td>
// // // // //               </tr>
// // // // //             ))}
// // // // //           </tbody>
// // // // //         </table>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default App;
// // // // import { useState } from "react";
// // // // import { db } from "./db";

// // // // function App() {
// // // //   const [name, setName] = useState("");
// // // //   const [age, setAge] = useState("");
// // // //   const [cgpa, setCgpa] = useState("");
// // // //   const [students, setStudents] = useState([]);
// // // //   const [avgAge, setAvgAge] = useState(0);
// // // //   const [avgCgpa, setAvgCgpa] = useState(0);

// // // //   const saveStudent = async () => {
// // // //     if (!name || !age || !cgpa) {
// // // //       alert("All fields are required!");
// // // //       return;
// // // //     }

// // // //     await db.students.add({
// // // //       name,
// // // //       age: parseInt(age),
// // // //       cgpa: parseFloat(cgpa)
// // // //     });

// // // //     alert("Saved!");

// // // //     setName("");
// // // //     setAge("");
// // // //     setCgpa("");
// // // //   };

// // // //   const viewStudents = async () => {
// // // //     const data = await db.students.toArray();
// // // //     setStudents(data);

// // // //     if (data.length > 0) {
// // // //       let totalAge = 0;
// // // //       let totalCgpa = 0;

// // // //       data.forEach((s) => {
// // // //         totalAge += s.age;
// // // //         totalCgpa += s.cgpa;
// // // //       });

// // // //       setAvgAge((totalAge / data.length).toFixed(2));
// // // //       setAvgCgpa((totalCgpa / data.length).toFixed(2));
// // // //     } else {
// // // //       setAvgAge(0);
// // // //       setAvgCgpa(0);
// // // //     }
// // // //   };

// // // //   const deleteStudent = async (id) => {
// // // //     await db.students.delete(id);
// // // //     viewStudents();
// // // //   };

// // // //   return (
// // // //     <div style={{
// // // //       maxWidth: "600px",
// // // //       margin: "50px auto",
// // // //       padding: "30px",
// // // //       borderRadius: "10px",
// // // //       background: "#f0f4f8",
// // // //       boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
// // // //       fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
// // // //     }}>
// // // //       <h2 style={{ textAlign: "center", color: "#333" }}>Student Form</h2>

// // // //       <div style={{ marginBottom: "15px" }}>
// // // //         <label style={{ fontWeight: "bold" }}>Name</label><br />
// // // //         <input
// // // //           value={name}
// // // //           onChange={(e) => setName(e.target.value)}
// // // //           placeholder="Enter name"
// // // //           style={{
// // // //             width: "100%",
// // // //             padding: "8px",
// // // //             borderRadius: "5px",
// // // //             border: "1px solid #ccc",
// // // //             marginTop: "5px"
// // // //           }}
// // // //         />
// // // //       </div>

// // // //       <div style={{ marginBottom: "15px" }}>
// // // //         <label style={{ fontWeight: "bold" }}>Age</label><br />
// // // //         <input
// // // //           type="number"
// // // //           value={age}
// // // //           onChange={(e) => setAge(e.target.value)}
// // // //           placeholder="Enter age"
// // // //           style={{
// // // //             width: "100%",
// // // //             padding: "8px",
// // // //             borderRadius: "5px",
// // // //             border: "1px solid #ccc",
// // // //             marginTop: "5px"
// // // //           }}
// // // //         />
// // // //       </div>

// // // //       <div style={{ marginBottom: "20px" }}>
// // // //         <label style={{ fontWeight: "bold" }}>CGPA</label><br />
// // // //         <input
// // // //           type="number"
// // // //           step="0.01"
// // // //           value={cgpa}
// // // //           onChange={(e) => setCgpa(e.target.value)}
// // // //           placeholder="Enter CGPA"
// // // //           style={{
// // // //             width: "100%",
// // // //             padding: "8px",
// // // //             borderRadius: "5px",
// // // //             border: "1px solid #ccc",
// // // //             marginTop: "5px"
// // // //           }}
// // // //         />
// // // //       </div>

// // // //       <div style={{ textAlign: "center", marginBottom: "30px" }}>
// // // //         <button
// // // //           onClick={saveStudent}
// // // //           style={{
// // // //             background: "#4caf50",
// // // //             color: "#fff",
// // // //             border: "none",
// // // //             padding: "10px 20px",
// // // //             marginRight: "10px",
// // // //             borderRadius: "5px",
// // // //             cursor: "pointer",
// // // //             fontWeight: "bold"
// // // //           }}
// // // //         >
// // // //           Save
// // // //         </button>
// // // //         <button
// // // //           onClick={viewStudents}
// // // //           style={{
// // // //             background: "#2196f3",
// // // //             color: "#fff",
// // // //             border: "none",
// // // //             padding: "10px 20px",
// // // //             borderRadius: "5px",
// // // //             cursor: "pointer",
// // // //             fontWeight: "bold"
// // // //           }}
// // // //         >
// // // //           View
// // // //         </button>
// // // //       </div>

// // // //       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
// // // //         <h4>Average CGPA: {avgCgpa}</h4>
// // // //         <h4>Average Age: {avgAge}</h4>
// // // //       </div>

// // // //       <hr style={{ margin: "30px 0" }} />

// // // //       <h2 style={{ textAlign: "center", color: "#333", marginBottom: "20px" }}>All Students</h2>

// // // //       {students.length === 0 ? (
// // // //         <p style={{ textAlign: "center", color: "#888" }}>No records found</p>
// // // //       ) : (
// // // //         <table style={{
// // // //           width: "100%",
// // // //           borderCollapse: "collapse",
// // // //           textAlign: "center",
// // // //           background: "#fff",
// // // //           borderRadius: "8px",
// // // //           overflow: "hidden"
// // // //         }}>
// // // //           <thead style={{ background: "#2196f3", color: "#fff" }}>
// // // //             <tr>
// // // //               <th style={{ padding: "10px" }}>ID</th>
// // // //               <th>Name</th>
// // // //               <th>Age</th>
// // // //               <th>CGPA</th>
// // // //               <th>Delete</th>
// // // //             </tr>
// // // //           </thead>
// // // //           <tbody>
// // // //             {students.map((s) => (
// // // //               <tr key={s.id} style={{ borderBottom: "1px solid #ddd" }}>
// // // //                 <td style={{ padding: "8px" }}>{s.id}</td>
// // // //                 <td>{s.name}</td>
// // // //                 <td>{s.age}</td>
// // // //                 <td>{s.cgpa}</td>
// // // //                 <td>
// // // //                   <button
// // // //                     onClick={() => deleteStudent(s.id)}
// // // //                     style={{
// // // //                       background: "#f44336",
// // // //                       color: "#fff",
// // // //                       border: "none",
// // // //                       padding: "5px 10px",
// // // //                       cursor: "pointer",
// // // //                       borderRadius: "5px",
// // // //                     }}
// // // //                   >
// // // //                     Delete
// // // //                   </button>
// // // //                 </td>
// // // //               </tr>
// // // //             ))}
// // // //           </tbody>
// // // //         </table>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // // export default App;
// // // import React, { useState, useEffect } from "react";
// // // import db from "./db";
// // // import "./App.css";

// // // function App() {
// // //   const [mode, setMode] = useState("login"); // login | welcome | signup | student | addSection
// // //   const [loggedInUser, setLoggedInUser] = useState(null);

// // //   // HARD CODED ADMIN LOGIN
// // //   const ADMIN_EMAIL = "mygmail@gmail.com";
// // //   const ADMIN_PASSWORD = "admin123";

// // //   const [loginData, setLoginData] = useState({ email: "", password: "" });

// // //   const handleLoginChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setLoginData({ ...loginData, [name]: value });
// // //   };

// // //   // LOGIN FUNCTION (Hard Coded Admin)
// // //   const handleLogin = (e) => {
// // //     e.preventDefault();

// // //     if (
// // //       loginData.email === ADMIN_EMAIL &&
// // //       loginData.password === ADMIN_PASSWORD
// // //     ) {
// // //       setLoggedInUser({ fullName: "Admin", type: "Admin" });
// // //       setMode("welcome");
// // //     } else {
// // //       alert("Invalid Credentials!");
// // //     }
// // //   };

// // //   // SIGNUP FORM DATA
// // //   const [formData, setFormData] = useState({
// // //     fullName: "",
// // //     email: "",
// // //     password: "",
// // //     confirmPassword: "",
// // //     type: "",
// // //     contact: "",
// // //     address: "",
// // //     agree: false,
// // //   });

// // //   const handleChange = (e) => {
// // //     const { name, value, type, checked } = e.target;
// // //     setFormData({
// // //       ...formData,
// // //       [name]: type === "checkbox" ? checked : value,
// // //     });
// // //   };

// // //   // SIGNUP VALIDATION
// // //   const validate = () => {
// // //     let errors = {};

// // //     if (!formData.fullName.trim()) errors.fullName = "Full Name Required";
// // //     if (!formData.email.trim()) errors.email = "Email Required";
// // //     if (!formData.password.trim()) errors.password = "Password Required";
// // //     if (formData.password !== formData.confirmPassword)
// // //       errors.confirmPassword = "Passwords do not match";
// // //     if (!formData.type.trim()) errors.type = "Select Type";

// // //     return errors;
// // //   };

// // //   // SIGNUP SUBMIT
// // //   const handleSignUp = async (e) => {
// // //     e.preventDefault();

// // //     const errors = validate();
// // //     if (Object.keys(errors).length !== 0) {
// // //       alert("Please fix form errors!");
// // //       return;
// // //     }

// // //     try {
// // //       await db.users.add(formData);
// // //       alert("Account Created!");
// // //       setMode("login");
// // //     } catch (err) {
// // //       console.log(err);
// // //     }
// // //   };

// // //   // STUDENT FORM
// // //   const [studentData, setStudentData] = useState({
// // //     regNo: "",
// // //     name: "",
// // //     parentname: "",
// // //     class: "",
// // //     section: "",
// // //     contact: "",
// // //   });

// // //   const handleStudentChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setStudentData({ ...studentData, [name]: value });
// // //   };

// // //   // DB Driven Class & Section
// // //   const [classes, setClasses] = useState([]);
// // //   const [filteredSections, setFilteredSections] = useState([]);

// // //   useEffect(() => {
// // //     // Load unique classes from sections table
// // //     db.sections.toArray().then((data) => {
// // //       const uniqueClasses = [...new Set(data.map((s) => s.className))];
// // //       setClasses(uniqueClasses);
// // //     });
// // //   }, [mode]); // reload when mode changes (optional)

// // //   useEffect(() => {
// // //     if (!studentData.class) {
// // //       setFilteredSections([]);
// // //       return;
// // //     }

// // //     db.sections
// // //       .where("className")
// // //       .equals(studentData.class)
// // //       .toArray()
// // //       .then(setFilteredSections);
// // //   }, [studentData.class]);

// // //   // ADD STUDENT TO DB
// // //   const handleAddStudent = async (e) => {
// // //     e.preventDefault();
// // //     if (!studentData.name || !studentData.regNo || !studentData.class || !studentData.section) {
// // //       alert("All fields required!");
// // //       return;
// // //     }
// // //     try {
// // //       await db.students.add(studentData);
// // //       alert("Student Added!");
// // //       setStudentData({ regNo: "", name: "", parentname: "", class: "", section: "", contact: "" });
// // //       setMode("welcome");
// // //     } catch (err) {
// // //       console.log(err);
// // //     }
// // //   };

// // //   // ADD SECTION FORM
// // //   const [sectionData, setSectionData] = useState({ className: "", sectionName: "" });

// // //   const handleSectionChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setSectionData({ ...sectionData, [name]: value });
// // //   };

// // //   const handleSaveSection = async (e) => {
// // //     e.preventDefault();
// // //     if (!sectionData.className || !sectionData.sectionName) {
// // //       alert("All fields required!");
// // //       return;
// // //     }
// // //     try {
// // //       await db.sections.add(sectionData);
// // //       alert("Section Added!");
// // //       setSectionData({ className: "", sectionName: "" });
// // //       setMode("welcome");
// // //     } catch (err) {
// // //       console.log(err);
// // //     }
// // //   };

// // //   return (
// // //     <div className="container">

// // //       {/* ========== LOGIN FORM ========== */}
// // //       {mode === "login" && (
// // //         <form className="signup-form" onSubmit={handleLogin}>
// // //           <h2>Admin Login</h2>

// // //           <label>Email:</label>
// // //           <input
// // //             type="email"
// // //             name="email"
// // //             value={loginData.email}
// // //             onChange={handleLoginChange}
// // //           />

// // //           <label>Password:</label>
// // //           <input
// // //             type="password"
// // //             name="password"
// // //             value={loginData.password}
// // //             onChange={handleLoginChange}
// // //           />

// // //           <button type="submit">Login</button>
// // //         </form>
// // //       )}

// // //       {/* ========== ADMIN DASHBOARD ========== */}
// // //       {mode === "welcome" && loggedInUser && (
// // //         <div className="welcome-screen">
// // //           <h2>WELCOME, ADMIN!</h2>

// // //           <button type="button" onClick={() => setMode("student")}>
// // //             Add Student
// // //           </button>
// // //           <br />
// // //           <button type="button" onClick={() => setMode("signup")}>
// // //             Create Account
// // //           </button>
// // //           <br />
// // //           <button type="button" onClick={() => setMode("addSection")}>
// // //             Add Section
// // //           </button>
// // //         </div>
// // //       )}

// // //       {/* ========== SIGNUP FORM ========== */}
// // //       {mode === "signup" && (
// // //         <form className="signup-form" onSubmit={handleSignUp}>
// // //           <h2>Create Account</h2>

// // //           <label>Full Name:</label>
// // //           <input
// // //             type="text"
// // //             name="fullName"
// // //             value={formData.fullName}
// // //             onChange={handleChange}
// // //           />

// // //           <label>Email:</label>
// // //           <input
// // //             type="email"
// // //             name="email"
// // //             value={formData.email}
// // //             onChange={handleChange}
// // //           />

// // //           <label>Password:</label>
// // //           <input
// // //             type="password"
// // //             name="password"
// // //             value={formData.password}
// // //             onChange={handleChange}
// // //           />

// // //           <label>Confirm Password:</label>
// // //           <input
// // //             type="password"
// // //             name="confirmPassword"
// // //             value={formData.confirmPassword}
// // //             onChange={handleChange}
// // //           />

// // //           <label>Type:</label>
// // //           <select name="type" value={formData.type} onChange={handleChange}>
// // //             <option value="">-- Select --</option>
// // //             <option value="Teacher">Teacher</option>
// // //             <option value="Student">Student</option>
// // //           </select>

// // //           <label>Contact:</label>
// // //           <input
// // //             type="text"
// // //             name="contact"
// // //             value={formData.contact}
// // //             onChange={handleChange}
// // //           />

// // //           <label>Address:</label>
// // //           <input
// // //             type="text"
// // //             name="address"
// // //             value={formData.address}
// // //             onChange={handleChange}
// // //           />

// // //           <button type="submit">Create Account</button>
// // //         </form>
// // //       )}

// // //       {/* ========== ADD STUDENT FORM ========== */}
// // //       {mode === "student" && (
// // //         <form className="addstudent-form" onSubmit={handleAddStudent}>
// // //           <h2>Add Student</h2>

// // //           <label>Registration No:</label>
// // //           <input
// // //             type="text"
// // //             name="regNo"
// // //             value={studentData.regNo}
// // //             onChange={handleStudentChange}
// // //           />

// // //           <label>Name:</label>
// // //           <input
// // //             type="text"
// // //             name="name"
// // //             value={studentData.name}
// // //             onChange={handleStudentChange}
// // //           />

// // //           <label>Class:</label>
// // //           <select name="class" value={studentData.class} onChange={handleStudentChange}>
// // //             <option value="">-- Select --</option>
// // //             {classes.map((cls) => (
// // //               <option key={cls} value={cls}>{cls}</option>
// // //             ))}
// // //           </select>

// // //           <label>Section:</label>
// // //           <select name="section" value={studentData.section} onChange={handleStudentChange}>
// // //             <option value="">-- Select --</option>
// // //             {filteredSections.map((sec) => (
// // //               <option key={sec.id} value={sec.sectionName}>{sec.sectionName}</option>
// // //             ))}
// // //           </select>

// // //           <label>Parent Name:</label>
// // //           <input
// // //             type="text"
// // //             name="parentname"
// // //             value={studentData.parentname}
// // //             onChange={handleStudentChange}
// // //           />

// // //           <label>Contact:</label>
// // //           <input
// // //             type="text"
// // //             name="contact"
// // //             value={studentData.contact}
// // //             onChange={handleStudentChange}
// // //           />

// // //           <button type="submit">Add Student</button>
// // //           <button type="button" onClick={() => setMode("welcome")}>Back</button>
// // //         </form>
// // //       )}

// // //       {/* ========== ADD SECTION FORM ========== */}
// // //       {mode === "addSection" && (
// // //         <form className="signup-form" onSubmit={handleSaveSection}>
// // //           <h2>Add Section</h2>

// // //           <label>Class Name:</label>
// // //           <input
// // //             type="text"
// // //             name="className"
// // //             value={sectionData.className}
// // //             onChange={handleSectionChange}
// // //           />

// // //           <label>Section:</label>
// // //           <select
// // //             name="sectionName"
// // //             value={sectionData.sectionName}
// // //             onChange={handleSectionChange}
// // //           >
// // //             <option value="">-- Select --</option>
// // //             <option value="A">A</option>
// // //             <option value="B">B</option>
// // //             <option value="C">C</option>
// // //           </select>

// // //           <button type="submit">Save</button>
// // //           <button type="button" onClick={() => setMode("welcome")}>Back</button>
// // //         </form>
// // //       )}

// // //     </div>
// // //   );
// // // }

// // // export default App;






// // //    //  ASSIGNMENT

// // // import React, { useEffect, useState } from "react";
// // // import { db, setupCategories } from "./LibraryDB";
// // // import "./App.css";

// // // function App() {
// // //   const [categories, setCategories] = useState([]);
// // //   const [books, setBooks] = useState([]);
// // //   const [bookForm, setBookForm] = useState({
// // //     title: "",
// // //     cost: "",
// // //     categoryKey: "",
// // //     imageData: "",
// // //   });
// // //   const [editingBookId, setEditingBookId] = useState(null);

// // //   useEffect(() => {
// // //     const fetchData = async () => {
// // //       await setupCategories();
// // //       const loadedCategories = await db.BookCategory.toArray();
// // //       setCategories(loadedCategories);
// // //       const loadedBooks = await db.Book.toArray();
// // //       setBooks(loadedBooks);
// // //     };
// // //     fetchData();
// // //   }, []);

// // //   const handleInputChange = (e) => {
// // //     const { name, value, files } = e.target;
// // //     if (name === "imageData" && files?.length > 0) {
// // //       const reader = new FileReader();
// // //       reader.onload = () => setBookForm({ ...bookForm, imageData: reader.result });
// // //       reader.readAsDataURL(files[0]);
// // //     } else {
// // //       setBookForm({ ...bookForm, [name]: value });
// // //     }
// // //   };

// // //   const handleSaveBook = async (e) => {
// // //     e.preventDefault();
// // //     if (editingBookId) {
// // //       await db.Book.update(editingBookId, bookForm);
// // //       setEditingBookId(null);
// // //     } else {
// // //       await db.Book.add(bookForm);
// // //     }
// // //     setBookForm({
// // //       title: "",
// // //       cost: "",
// // //       categoryKey: "",
// // //       imageData: "",
// // //     });
// // //     setBooks(await db.Book.toArray());
// // //   };

// // //   const handleUpdateBook = (book) => {
// // //     setBookForm({
// // //       title: book.title,
// // //       cost: book.cost,
// // //       categoryKey: book.categoryKey,
// // //       imageData: book.imageData,
// // //     });
// // //     setEditingBookId(book.id);
// // //   };

// // //   const handleRemoveBook = async (id) => {
// // //     await db.Book.delete(id);
// // //     setBooks(await db.Book.toArray());
// // //   };

// // //   const getCategoryName = (id) => {
// // //     const category = categories.find((c) => c.id === Number(id));
// // //     return category ? category.name : "";
// // //   };

// // //   return (
// // //     <div className="container">
// // //       <h1>Book Manager App</h1>
// // //       <form onSubmit={handleSaveBook} className="form">
// // //         <div className="form-group">
// // //           <label>Book Title</label>
// // //           <input
// // //             type="text"
// // //             name="title"
// // //             placeholder="Enter Title"
// // //             value={bookForm.title}
// // //             onChange={handleInputChange}
// // //             required
// // //           />
// // //         </div>
// // //         <div className="form-group">
// // //           <label>Cost</label>
// // //           <input
// // //             type="number"
// // //             name="cost"
// // //             placeholder="Enter Cost"
// // //             value={bookForm.cost}
// // //             onChange={handleInputChange}
// // //             required
// // //           />
// // //         </div>
// // //         <div className="form-group">
// // //           <label>Category</label>
// // //           <select
// // //             name="categoryKey"
// // //             value={bookForm.categoryKey}
// // //             onChange={handleInputChange}
// // //             required
// // //           >
// // //             <option value="">Choose Category</option>
// // //             {[...new Map(categories.map((c) => [c.name, c])).values()].map(
// // //               (c) => (
// // //                 <option key={c.id} value={c.id}>
// // //                   {c.name}
// // //                 </option>
// // //               )
// // //             )}
// // //           </select>
// // //         </div>
// // //         <div className="form-group">
// // //           <label>Cover Image</label>
// // //           <input type="file" name="imageData" onChange={handleInputChange} />
// // //         </div>
// // //         <div className="form-buttons">
// // //           <button type="submit">{editingBookId ? "Update" : "Add"} Book</button>
// // //           <button
// // //             type="button"
// // //             className="btn-cancel"
// // //             onClick={() => {
// // //               setBookForm({
// // //                 title: "",
// // //                 cost: "",
// // //                 categoryKey: "",
// // //                 imageData: "",
// // //               });
// // //               setEditingBookId(null);
// // //             }}
// // //           >
// // //             Cancel
// // //           </button>
// // //         </div>
// // //       </form>
// // //       <h2>Books List</h2>
// // //       <div className="book-list">
// // //         <div className="book-header">
// // //           <div>ID</div>
// // //           <div>Title</div>
// // //           <div>Cost</div>
// // //           <div>Category</div>
// // //           <div>Cover</div>
// // //           <div>Actions</div>
// // //         </div>
// // //         {books.map((book) => (
// // //           <div className="book-row" key={book.id}>
// // //             <div>{book.id}</div>
// // //             <div>{book.title}</div>
// // //             <div>{book.cost}</div>
// // //             <div>{getCategoryName(book.categoryKey)}</div>
// // //             <div>
// // //               {book.imageData && (
// // //                 <img src={book.imageData} alt="cover" className="cover-row" />
// // //               )}
// // //             </div>
// // //             <div className="action-buttons">
// // //               <button
// // //                 className="btn-edit"
// // //                 onClick={() => handleUpdateBook(book)}
// // //               >
// // //                 Edit
// // //               </button>
// // //               <button
// // //                 className="btn-delete"
// // //                 onClick={() => handleRemoveBook(book.id)}
// // //               >
// // //                 Delete
// // //               </button>
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default App;                                                                                                                                        ///////////////////////////////////////////////////////////////////                                                                                                                                                                  ///////////////////////////////////////////////////////////////////                                                                                                                                                                   ///////////////////////////////////////////////////////////////////                                                                                                                                                                   ///////////////////////////////////////////////////////////////////                                                                                                                                                                  ///////////////////////////////////////////////////////////////////                                                                                                                                                                  ///////////////////////////////////////////////////////////////////                                                                                                                                                                   import Dexie from "dexie";

// // //    //ASSIGNMENT


// // import React, { useState, useEffect } from "react";
// // import db from "./db";
// // import "./App.css";

// // function App() {
// //   const [mode, setMode] = useState("login"); // login | welcome | signup | student | addSection
// //   const [loggedInUser, setLoggedInUser] = useState(null);

// //   // HARD CODED ADMIN LOGIN
// //   const ADMIN_EMAIL = "admin@gmail.com";
// //   const ADMIN_PASSWORD = "admin123";

// //   const [loginData, setLoginData] = useState({ email: "", password: "" });

// //   const handleLoginChange = (e) => {
// //     const { name, value } = e.target;
// //     setLoginData({ ...loginData, [name]: value });
// //   };

// //   // LOGIN FUNCTION (Hard Coded Admin)
// //   const handleLogin = (e) => {
// //     e.preventDefault();

// //     if (
// //       loginData.email === ADMIN_EMAIL &&
// //       loginData.password === ADMIN_PASSWORD
// //     ) {
// //       setLoggedInUser({ fullName: "Admin", type: "Admin" });
// //       setMode("welcome");
// //     } else {
// //       alert("Invalid Credentials!");
// //     }
// //   };

// //   // SIGNUP FORM DATA
// //   const [formData, setFormData] = useState({
// //     fullName: "",
// //     email: "",
// //     password: "",
// //     confirmPassword: "",
// //     type: "",
// //     contact: "",
// //     address: "",
// //     agree: false,
// //   });

// //   const handleChange = (e) => {
// //     const { name, value, type, checked } = e.target;
// //     setFormData({
// //       ...formData,
// //       [name]: type === "checkbox" ? checked : value,
// //     });
// //   };

// //   // SIGNUP VALIDATION
// //   const validate = () => {
// //     let errors = {};

// //     if (!formData.fullName.trim()) errors.fullName = "Full Name Required";
// //     if (!formData.email.trim()) errors.email = "Email Required";
// //     if (!formData.password.trim()) errors.password = "Password Required";
// //     if (formData.password !== formData.confirmPassword)
// //       errors.confirmPassword = "Passwords do not match";
// //     if (!formData.type.trim()) errors.type = "Select Type";

// //     return errors;
// //   };

// //   // SIGNUP SUBMIT
// //   const handleSignUp = async (e) => {
// //     e.preventDefault();

// //     const errors = validate();
// //     if (Object.keys(errors).length !== 0) {
// //       alert("Please fix form errors!");
// //       return;
// //     }

// //     try {
// //       await db.users.add(formData);
// //       alert("Account Created!");
// //       setMode("login");
// //     } catch (err) {
// //       console.log(err);
// //     }
// //   };

// //   // STUDENT FORM
// //   const [studentData, setStudentData] = useState({
// //     regNo: "",
// //     name: "",
// //     parentname: "",
// //     class: "",
// //     section: "",
// //     contact: "",
// //   });

// //   const handleStudentChange = (e) => {
// //     const { name, value } = e.target;
// //     setStudentData({ ...studentData, [name]: value });
// //   };

// //   // DB Driven Class & Section
// //   const [classes, setClasses] = useState([]);
// //   const [filteredSections, setFilteredSections] = useState([]);

// //   useEffect(() => {
// //     // Load unique classes from sections table
// //     db.sections.toArray().then((data) => {
// //       const uniqueClasses = [...new Set(data.map((s) => s.className))];
// //       setClasses(uniqueClasses);
// //     });
// //   }, [mode]); // reload when mode changes (optional)

// //   useEffect(() => {
// //     if (!studentData.class) {
// //       setFilteredSections([]);
// //       return;
// //     }

// //     db.sections
// //       .where("className")
// //       .equals(studentData.class)
// //       .toArray()
// //       .then(setFilteredSections);
// //   }, [studentData.class]);

// //   // ADD STUDENT TO DB
// //   const handleAddStudent = async (e) => {
// //     e.preventDefault();
// //     if (!studentData.name || !studentData.regNo || !studentData.class || !studentData.section) {
// //       alert("All fields required!");
// //       return;
// //     }
// //     try {
// //       await db.students.add(studentData);
// //       alert("Student Added!");
// //       setStudentData({ regNo: "", name: "", parentname: "", class: "", section: "", contact: "" });
// //       setMode("welcome");
// //     } catch (err) {
// //       console.log(err);
// //     }
// //   };

// //   // ADD SECTION FORM
// //   const [sectionData, setSectionData] = useState({ className: "", sectionName: "" });

// //   const handleSectionChange = (e) => {
// //     const { name, value } = e.target;
// //     setSectionData({ ...sectionData, [name]: value });
// //   };

// //   const handleSaveSection = async (e) => {
// //     e.preventDefault();
// //     if (!sectionData.className || !sectionData.sectionName) {
// //       alert("All fields required!");
// //       return;
// //     }
// //     try {
// //       await db.sections.add(sectionData);
// //       alert("Section Added!");
// //       setSectionData({ className: "", sectionName: "" });
// //       setMode("welcome");
// //     } catch (err) {
// //       console.log(err);
// //     }
// //   };

// //   return (
// //     <div className="container">

// //       {/* ========== LOGIN FORM ========== */}
// //       {mode === "login" && (
// //         <form className="signup-form" onSubmit={handleLogin}>
// //           <h2>Admin Login</h2>

// //           <label>Email:</label>
// //           <input
// //             type="email"
// //             name="email"
// //             value={loginData.email}
// //             onChange={handleLoginChange}
// //           />

// //           <label>Password:</label>
// //           <input
// //             type="password"
// //             name="password"
// //             value={loginData.password}
// //             onChange={handleLoginChange}
// //           />

// //           <button type="submit">Login</button>
// //         </form>
// //       )}

// //       {/* ========== ADMIN DASHBOARD ========== */}
// //       {mode === "welcome" && loggedInUser && (
// //         <div className="welcome-screen">
// //           <h2>WELCOME, ADMIN!</h2>

// //           <button type="button" onClick={() => setMode("student")}>
// //             Add Student
// //           </button>
// //           <br />
// //           <button type="button" onClick={() => setMode("signup")}>
// //             Create Account
// //           </button>
// //           <br />
// //           <button type="button" onClick={() => setMode("addSection")}>
// //             Add Section
// //           </button>
// //         </div>
// //       )}

// //       {/* ========== SIGNUP FORM ========== */}
// //       {mode === "signup" && (
// //         <form className="signup-form" onSubmit={handleSignUp}>
// //           <h2>Create Account</h2>

// //           <label>Full Name:</label>
// //           <input
// //             type="text"
// //             name="fullName"
// //             value={formData.fullName}
// //             onChange={handleChange}
// //           />

// //           <label>Email:</label>
// //           <input
// //             type="email"
// //             name="email"
// //             value={formData.email}
// //             onChange={handleChange}
// //           />

// //           <label>Password:</label>
// //           <input
// //             type="password"
// //             name="password"
// //             value={formData.password}
// //             onChange={handleChange}
// //           />

// //           <label>Confirm Password:</label>
// //           <input
// //             type="password"
// //             name="confirmPassword"
// //             value={formData.confirmPassword}
// //             onChange={handleChange}
// //           />

// //           <label>Type:</label>
// //           <select name="type" value={formData.type} onChange={handleChange}>
// //             <option value="">-- Select --</option>
// //             <option value="Teacher">Teacher</option>
// //             <option value="Student">Student</option>
// //           </select>

// //           <label>Contact:</label>
// //           <input
// //             type="text"
// //             name="contact"
// //             value={formData.contact}
// //             onChange={handleChange}
// //           />

// //           <label>Address:</label>
// //           <input
// //             type="text"
// //             name="address"
// //             value={formData.address}
// //             onChange={handleChange}
// //           />

// //           <button type="submit">Create Account</button>
// //         </form>
// //       )}

// //       {/* ========== ADD STUDENT FORM ========== */}
// //       {mode === "student" && (
// //         <form className="addstudent-form" onSubmit={handleAddStudent}>
// //           <h2>Add Student</h2>

// //           <label>Registration No:</label>
// //           <input
// //             type="text"
// //             name="regNo"
// //             value={studentData.regNo}
// //             onChange={handleStudentChange}
// //           />

// //           <label>Name:</label>
// //           <input
// //             type="text"
// //             name="name"
// //             value={studentData.name}
// //             onChange={handleStudentChange}
// //           />

// //           <label>Class:</label>
// //           <select name="class" value={studentData.class} onChange={handleStudentChange}>
// //             <option value="">-- Select --</option>
// //             {classes.map((cls) => (
// //               <option key={cls} value={cls}>{cls}</option>
// //             ))}
// //           </select>

// //           <label>Section:</label>
// //           <select name="section" value={studentData.section} onChange={handleStudentChange}>
// //             <option value="">-- Select --</option>
// //             {filteredSections.map((sec) => (
// //               <option key={sec.id} value={sec.sectionName}>{sec.sectionName}</option>
// //             ))}
// //           </select>

// //           <label>Parent Name:</label>
// //           <input
// //             type="text"
// //             name="parentname"
// //             value={studentData.parentname}
// //             onChange={handleStudentChange}
// //           />

// //           <label>Contact:</label>
// //           <input
// //             type="text"
// //             name="contact"
// //             value={studentData.contact}
// //             onChange={handleStudentChange}
// //           />

// //           <button type="submit">Add Student</button>
// //           <button type="button" onClick={() => setMode("welcome")}>Back</button>
// //         </form>
// //       )}

// //       {/* ========== ADD SECTION FORM ========== */}
// //       {mode === "addSection" && (
// //         <form className="signup-form" onSubmit={handleSaveSection}>
// //           <h2>Add Section</h2>

// //           <label>Class Name:</label>
// //           <input
// //             type="text"
// //             name="className"
// //             value={sectionData.className}
// //             onChange={handleSectionChange}
// //           />

// //           <label>Section:</label>
// //           <select
// //             name="sectionName"
// //             value={sectionData.sectionName}
// //             onChange={handleSectionChange}
// //           >
// //             <option value="">-- Select --</option>
// //             <option value="A">A</option>
// //             <option value="B">B</option>
// //             <option value="C">C</option>
// //           </select>

// //           <button type="submit">Save</button>
// //           <button type="button" onClick={() => setMode("welcome")}>Back</button>
// //         </form>
// //       )}

// //     </div>
// //   );
// // }

// // export default App;


// // src/App.jsx
// import React, { useEffect, useState } from "react";
// import db from "./db";
// import "./App.css";

// /*
//   Flow:
//   - Admin login (hardcoded) -> welcome/admin dashboard
//     - Create teacher accounts (type "Teacher")
//     - Add Section (className + sectionName) -> dynamic
//     - Add Student (choose class and section from DB)
//     - Assign Section to Teacher (choose teacher -> choose class -> filtered sections -> choose subjects -> assign)
//   - Teacher login (email/password from DB) -> sees only assigned sections and can click to view students in that section
// */

// const ADMIN_EMAIL = "admin@gmail.com";
// const ADMIN_PASSWORD = "admin123";

// // Simple subject list (you can later store subjects in DB if you want them editable)
// const DEFAULT_SUBJECTS = ["OS", "Math", "English", "Data Structures"];

// function App() {
//   const [mode, setMode] = useState("login"); // login | admin | signup | addSection | addStudent | assignSection | teacherDashboard | sectionDetails
//   const [loginData, setLoginData] = useState({ email: "", password: "" });
//   const [loggedInUser, setLoggedInUser] = useState(null);

//   // General form states
//   const [formUser, setFormUser] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//     type: "Teacher",
//     contact: "",
//     address: "",
//   });

//   // Section state
//   const [sectionData, setSectionData] = useState({ className: "", sectionName: "" });

//   // Student state
//   const [studentData, setStudentData] = useState({
//     regNo: "",
//     name: "",
//     parentname: "",
//     className: "",
//     sectionName: "",
//     contact: "",
//   });

//   // Assign state
//   const [teachers, setTeachers] = useState([]);
//   const [classes, setClasses] = useState([]); // unique className array
//   const [filteredSections, setFilteredSections] = useState([]);
//   const [assignState, setAssignState] = useState({
//     teacherId: "",
//     className: "",
//     sectionName: "",
//     subjects: [],
//   });

//   // Section details view
//   const [viewStudents, setViewStudents] = useState([]);
//   const [viewingSection, setViewingSection] = useState(null);

//   // Load teachers and classes on relevant modes
//   useEffect(() => {
//     const loadData = async () => {
//       const t = await db.users.where("type").equals("Teacher").toArray();
//       setTeachers(t);

//       const secs = await db.sections.toArray();
//       const uniqueClasses = [...new Set(secs.map((s) => s.className))];
//       setClasses(uniqueClasses);
//     };
//     loadData();
//   }, [mode]);

//   // Update filteredSections when assignState.className changes
//   useEffect(() => {
//     if (!assignState.className) {
//       setFilteredSections([]);
//       return;
//     }
//     db.sections
//       .where("className")
//       .equals(assignState.className)
//       .toArray()
//       .then(setFilteredSections);
//   }, [assignState.className]);

//   // Update filtered sections in student add form
//   useEffect(() => {
//     if (!studentData.className) {
//       setFilteredSections([]);
//       return;
//     }
//     db.sections
//       .where("className")
//       .equals(studentData.className)
//       .toArray()
//       .then((arr) => {
//         // use same filteredSections state for both forms (ok)
//         setFilteredSections(arr);
//       });
//   }, [studentData.className]);

//   // LOGIN HANDLERS
//   const handleLoginChange = (e) => {
//     const { name, value } = e.target;
//     setLoginData({ ...loginData, [name]: value });
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     // Admin hardcoded
//     if (loginData.email === ADMIN_EMAIL && loginData.password === ADMIN_PASSWORD) {
//       setLoggedInUser({ fullName: "Admin", type: "Admin" });
//       setMode("admin");
//       setLoginData({ email: "", password: "" });
//       return;
//     }

//     // Look up in users table
//     const user = await db.users
//       .where({ email: loginData.email, password: loginData.password })
//       .first();

//     if (user) {
//       setLoggedInUser(user);
//       if (user.type === "Teacher") {
//         setMode("teacherDashboard");
//       } else {
//         // default fallback
//         setMode("admin");
//       }
//       setLoginData({ email: "", password: "" });
//     } else {
//       alert("Invalid credentials");
//     }
//   };

//   // CREATE USER (Admin only)
//   const handleFormUserChange = (e) => {
//     const { name, value } = e.target;
//     setFormUser((s) => ({ ...s, [name]: value }));
//   };

//   const handleCreateUser = async (e) => {
//     e.preventDefault();
//     if (!formUser.fullName || !formUser.email || !formUser.password || !formUser.type) {
//       alert("Please fill required fields");
//       return;
//     }
//     try {
//       // add assignedSections empty array for teachers
//       const toAdd = {
//         ...formUser,
//         assignedSections: formUser.type === "Teacher" ? [] : undefined,
//       };
//       await db.users.add(toAdd);
//       alert("User created");
//       setFormUser({ fullName: "", email: "", password: "", type: "Teacher", contact: "", address: "" });
//       setMode("admin");
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // ADD SECTION
//   const handleSectionChange = (e) => {
//     const { name, value } = e.target;
//     setSectionData((s) => ({ ...s, [name]: value }));
//   };

//   const handleSaveSection = async (e) => {
//     e.preventDefault();
//     if (!sectionData.className || !sectionData.sectionName) {
//       alert("Provide class and section");
//       return;
//     }
//     try {
//       await db.sections.add({ ...sectionData });
//       alert("Section added");
//       setSectionData({ className: "", sectionName: "" });
//       // refresh classes
//       const secs = await db.sections.toArray();
//       const uniqueClasses = [...new Set(secs.map((s) => s.className))];
//       setClasses(uniqueClasses);
//       setMode("admin");
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // ADD STUDENT
//   const handleStudentChange = (e) => {
//     const { name, value } = e.target;
//     setStudentData((s) => ({ ...s, [name]: value }));
//   };

//   const handleAddStudent = async (e) => {
//     e.preventDefault();
//     const required = ["regNo", "name", "className", "sectionName"];
//     for (let r of required) {
//       if (!studentData[r]) {
//         alert("Fill all required fields");
//         return;
//       }
//     }
//     try {
//       await db.students.add({ ...studentData });
//       alert("Student added");
//       setStudentData({ regNo: "", name: "", parentname: "", className: "", sectionName: "", contact: "" });
//       setMode("admin");
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // ASSIGN SECTION TO TEACHER
//   const handleAssignChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     if (name === "subjects") {
//       setAssignState((s) => {
//         const newSubjects = checked
//           ? [...s.subjects, value]
//           : s.subjects.filter((sub) => sub !== value);
//         return { ...s, subjects: newSubjects };
//       });
//     } else {
//       setAssignState((s) => ({ ...s, [name]: value }));
//     }
//   };

//   const handleAssign = async (e) => {
//     e.preventDefault();
//     const { teacherId, className, sectionName, subjects } = assignState;
//     if (!teacherId || !className || !sectionName) {
//       alert("Select teacher, class and section");
//       return;
//     }
//     try {
//       // fetch teacher
//       const teacher = await db.users.get(Number(teacherId));
//       if (!teacher) {
//         alert("Teacher not found");
//         return;
//       }
//       const assigned = teacher.assignedSections || [];

//       // avoid duplicates
//       const already = assigned.some(
//         (a) => a.className === className && a.sectionName === sectionName
//       );
//       if (already) {
//         alert("This section already assigned to this teacher");
//         return;
//       }

//       const newAssign = {
//         className,
//         sectionName,
//         subjects: subjects && subjects.length ? [...subjects] : [],
//       };

//       const updated = [...assigned, newAssign];
//       await db.users.update(Number(teacherId), { assignedSections: updated });

//       alert("Assigned successfully");
//       // reset assign state
//       setAssignState({ teacherId: "", className: "", sectionName: "", subjects: [] });
//       // refresh teachers list
//       const t = await db.users.where("type").equals("Teacher").toArray();
//       setTeachers(t);
//       setMode("admin");
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // TEACHER: view students for assigned section
//   const openSectionDetails = async (section) => {
//     setViewingSection(section);
//     const students = await db.students
//       .where({ className: section.className, sectionName: section.sectionName })
//       .toArray();
//     setViewStudents(students);
//     setMode("sectionDetails");
//   };

//   // LOGOUT
//   const handleLogout = () => {
//     setLoggedInUser(null);
//     setMode("login");
//     setViewStudents([]);
//     setViewingSection(null);
//   };

//   // Quick helper to render admin top actions
//   const AdminControls = () => (
//     <div className="admin-controls">
//       <button onClick={() => { setMode("signup"); }}>Create Teacher Account</button>
//       <button onClick={() => { setMode("addSection"); }}>Add Section</button>
//       <button onClick={() => { setMode("addStudent"); }}>Add Student</button>
//       <button onClick={() => { setMode("assignSection"); }}>Assign Section to Teacher</button>
//       <button onClick={handleLogout}>Logout</button>
//     </div>
//   );

//   // ---------- RENDER ----------
//   return (
//     <div className="container">
//       <h1>School Admin / Teacher App</h1>

//       {/* LOGIN */}
//       {mode === "login" && (
//         <form className="card" onSubmit={handleLogin}>
//           <h2>Login</h2>
//           <label>Email</label>
//           <input name="email" value={loginData.email} onChange={handleLoginChange} />
//           <label>Password</label>
//           <input type="password" name="password" value={loginData.password} onChange={handleLoginChange} />
//           <div style={{ marginTop: 10 }}>
//             <button type="submit">Login</button>
//           </div>
//           <p style={{ marginTop: 10, fontSize: 13 }}>
//             Admin (hardcoded): <strong>admin@gmail.com / admin123</strong>
//           </p>
//         </form>
//       )}

//       {/* ADMIN DASHBOARD */}
//       {mode === "admin" && loggedInUser && loggedInUser.type === "Admin" && (
//         <div className="card">
//           <h2>Welcome, Admin</h2>
//           <AdminControls />
//         </div>
//       )}

//       {/* CREATE USER (SIGNUP) */}
//       {mode === "signup" && (
//         <form className="card" onSubmit={handleCreateUser}>
//           <h2>Create User (Teacher)</h2>
//           <label>Full Name</label>
//           <input name="fullName" value={formUser.fullName} onChange={handleFormUserChange} />
//           <label>Email</label>
//           <input name="email" value={formUser.email} onChange={handleFormUserChange} />
//           <label>Password</label>
//           <input type="password" name="password" value={formUser.password} onChange={handleFormUserChange} />
//           <label>Contact</label>
//           <input name="contact" value={formUser.contact} onChange={handleFormUserChange} />
//           <label>Address</label>
//           <input name="address" value={formUser.address} onChange={handleFormUserChange} />
//           <div style={{ marginTop: 10 }}>
//             <button type="submit">Create</button>
//             <button type="button" onClick={() => { setMode("admin"); }}>Back</button>
//           </div>
//         </form>
//       )}

//       {/* ADD SECTION */}
//       {mode === "addSection" && (
//         <form className="card" onSubmit={handleSaveSection}>
//           <h2>Add Section</h2>
//           <label>Class Name (e.g., BCS)</label>
//           <input name="className" value={sectionData.className} onChange={handleSectionChange} />
//           <label>Section Name (e.g., 3A)</label>
//           <input name="sectionName" value={sectionData.sectionName} onChange={handleSectionChange} />
//           <div style={{ marginTop: 10 }}>
//             <button type="submit">Save Section</button>
//             <button type="button" onClick={() => setMode("admin")}>Back</button>
//           </div>
//         </form>
//       )}

//       {/* ADD STUDENT */}
//       {mode === "addStudent" && (
//         <form className="card" onSubmit={handleAddStudent}>
//           <h2>Add Student</h2>
//           <label>Reg No</label>
//           <input name="regNo" value={studentData.regNo} onChange={handleStudentChange} />
//           <label>Name</label>
//           <input name="name" value={studentData.name} onChange={handleStudentChange} />
//           <label>Class</label>
//           <select name="className" value={studentData.className} onChange={handleStudentChange}>
//             <option value="">-- Select Class --</option>
//             {classes.map((c) => <option key={c} value={c}>{c}</option>)}
//           </select>
//           <label>Section</label>
//           <select name="sectionName" value={studentData.sectionName} onChange={handleStudentChange}>
//             <option value="">-- Select Section --</option>
//             {filteredSections.map((s) => (
//               <option key={s.id} value={s.sectionName}>{s.sectionName}</option>
//             ))}
//           </select>
//           <label>Parent Name</label>
//           <input name="parentname" value={studentData.parentname} onChange={handleStudentChange} />
//           <label>Contact</label>
//           <input name="contact" value={studentData.contact} onChange={handleStudentChange} />
//           <div style={{ marginTop: 10 }}>
//             <button type="submit">Add Student</button>
//             <button type="button" onClick={() => setMode("admin")}>Back</button>
//           </div>
//         </form>
//       )}

//       {/* ASSIGN SECTION TO TEACHER */}
//       {mode === "assignSection" && (
//         <form className="card" onSubmit={handleAssign}>
//           <h2>Assign Section to Teacher</h2>

//           <label>Teacher</label>
//           <select name="teacherId" value={assignState.teacherId} onChange={handleAssignChange}>
//             <option value="">-- Select Teacher --</option>
//             {teachers.map((t) => (
//               <option key={t.id} value={t.id}>{t.fullName} ({t.email})</option>
//             ))}
//           </select>

//           <label>Class</label>
//           <select name="className" value={assignState.className} onChange={handleAssignChange}>
//             <option value="">-- Select Class --</option>
//             {classes.map((c) => <option key={c} value={c}>{c}</option>)}
//           </select>

//           <label>Section</label>
//           <select name="sectionName" value={assignState.sectionName} onChange={handleAssignChange}>
//             <option value="">-- Select Section --</option>
//             {filteredSections.map((s) => (
//               <option key={s.id} value={s.sectionName}>{s.sectionName}</option>
//             ))}
//           </select>

//           <label>Subjects (optional)</label>
//           <div className="subjects-row">
//             {DEFAULT_SUBJECTS.map((sub) => (
//               <label key={sub} className="subject-label">
//                 <input
//                   type="checkbox"
//                   name="subjects"
//                   value={sub}
//                   checked={assignState.subjects.includes(sub)}
//                   onChange={handleAssignChange}
//                 />
//                 {sub}
//               </label>
//             ))}
//           </div>

//           <div style={{ marginTop: 12 }}>
//             <button type="submit">Assign</button>
//             <button type="button" onClick={() => setMode("admin")}>Back</button>
//           </div>
//         </form>
//       )}

//       {/* TEACHER DASHBOARD */}
//       {mode === "teacherDashboard" && loggedInUser && loggedInUser.type === "Teacher" && (
//         <div className="card">
//           <h2>Welcome, {loggedInUser.fullName}</h2>
//           <p>Assigned Sections:</p>
//           <div className="assigned-list">
//             {(loggedInUser.assignedSections || []).length === 0 && <p>No sections assigned yet.</p>}
//             {(loggedInUser.assignedSections || []).map((sec, idx) => (
//               <div className="assigned-item" key={idx}>
//                 <div>
//                   <strong>{sec.className}-{sec.sectionName}</strong>
//                   <div style={{ fontSize: 13 }}>{sec.subjects?.join(", ")}</div>
//                 </div>
//                 <div>
//                   <button onClick={() => openSectionDetails(sec)}>View Students</button>
//                 </div>
//               </div>
//             ))}
//           </div>
//           <div style={{ marginTop: 12 }}>
//             <button onClick={handleLogout}>Logout</button>
//           </div>
//         </div>
//       )}

//       {/* SECTION DETAILS (teacher sees students) */}
//       {mode === "sectionDetails" && viewingSection && (
//         <div className="card">
//           <h2>Students: {viewingSection.className}-{viewingSection.sectionName}</h2>
//           {viewStudents.length === 0 ? (
//             <p>No students found in this section.</p>
//           ) : (
//             <div className="students-list">
//               {viewStudents.map((s) => (
//                 <div key={s.id} className="student-row">
//                   <div><strong>{s.name}</strong> ({s.regNo})</div>
//                   <div>{s.parentname}</div>
//                   <div>{s.contact}</div>
//                 </div>
//               ))}
//             </div>
//           )}
//           <div style={{ marginTop: 12 }}>
//             <button onClick={() => { setMode("teacherDashboard"); }}>Back</button>
//             <button onClick={handleLogout}>Logout</button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;


import { useState } from "react";
import { db } from "./db";
import "./App.css";

function App() {
  // POST states
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [origin, setOrigin] = useState("");
  const [meaning, setMeaning] = useState("");

  // GET states
  const [searchName, setSearchName] = useState("");
  const [result, setResult] = useState(null);

  // SAVE DATA (POST)
  const saveData = async () => {
    if (!name) {
      alert("Name is required");
      return;
    }

    await db.names.put({
      name,
      gender,
      origin,
      meaning,
    });

    alert("Data Saved in Dexie DB");

    setName("");
    setGender("");
    setOrigin("");
    setMeaning("");
  };

  // GET DATA
  const getData = async () => {
    const data = await db.names.get(searchName);
    setResult(data);
  };

  return (
    <div className="container">
      <h2>POST – Save Data</h2>

      <input value={name} placeholder="Name"
        onChange={(e) => setName(e.target.value)} />

      <input value={gender} placeholder="Gender"
        onChange={(e) => setGender(e.target.value)} />

      <input value={origin} placeholder="Origin"
        onChange={(e) => setOrigin(e.target.value)} />

      <input value={meaning} placeholder="Meaning"
        onChange={(e) => setMeaning(e.target.value)} />

      <button onClick={saveData}>Save</button>

      <hr />

      <h2>GET – Fetch Data</h2>

      <input placeholder="Enter Name"
        onChange={(e) => setSearchName(e.target.value)} />

      <button onClick={getData}>Get</button>

      {result ? (
        <div className="result">
          <p><b>Name:</b> {result.name}</p>
          <p><b>Gender:</b> {result.gender}</p>
          <p><b>Origin:</b> {result.origin}</p>
          <p><b>Meaning:</b> {result.meaning}</p>
        </div>
      ) : (
        searchName && <p>No record found</p>
      )}
    </div>
  );
}

export default App;
