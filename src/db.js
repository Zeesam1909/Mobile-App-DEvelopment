// // // import Dexie from "dexie";

// // // export const db = new Dexie("UserDatabase");

// // // db.version(1).stores({
// // //   users: "++id, fullName, email, password, type, contact, address",
// // // });

// // // db.open().catch((err) => {
// // //   console.error("Failed to open db:", err.stack || err);
// // // });

// // // export default db;


// // // import Dexie from "dexie";

// // // export const db = new Dexie("StudentsDB");

// // // db.version(1).stores({
// // //   students: "++id, name, age, cgpa"
// // // });
// // import Dexie from "dexie";

// // // Database
// // export const db = new Dexie("UserDatabase");

// // db.version(1).stores({
// //   users: "++id, fullName, email, password, type, contact, address",
// //   student: "++id, regNo, name, class, section, parentname, contact",
// //   sections: "++id, className, sectionName" // ✅ New table for sections
// // });

// // // Open DB
// // db.open().catch((err) => {
// //   console.error("Failed to open db:", err.stack || err);
// // });

// // export default db;


// // //ASSIGNMENT
// // import Dexie from "dexie";

// // export const db = new Dexie("LibraryDB");

// // db.version(1).stores({
// //   BookCategory: "++id, name",
// //   Book: "++id, title, cost, categoryKey, imageData",
// // });

// // export const setupCategories = async () => {
// //   const existing = await db.BookCategory.count();

// //   if (existing === 0) {
// //     await db.BookCategory.bulkAdd([
// //       { name: "Fiction" },
// //       { name: "Science" },
// //       { name: "Programming" },
// //       { name: "History" },
// //     ]);
// //   }
// // };
// // //ASSIGNMENT

// import Dexie from "dexie";

// // Database
// export const db = new Dexie("UserDatabase");

// db.version(1).stores({
//   users: "++id, fullName, email, password, type, contact, address",
//   student: "++id, regNo, name, class, section, parentname, contact",
//   sections: "++id, className, sectionName" // ✅ New table for sections
// });

// // Open DB
// db.open().catch((err) => {
//   console.error("Failed to open db:", err.stack || err);
// });

// export default db;



import Dexie from "dexie";

export const db = new Dexie("NameDictionaryDB");

db.version(1).stores({
  names: "name, gender, origin, meaning"
});
