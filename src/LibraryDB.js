import Dexie from "dexie";

export const db = new Dexie("LibraryDB");

db.version(1).stores({
  BookCategory: "++id, name",
  Book: "++id, title, cost, categoryKey, imageData",
});

export const setupCategories = async () => {
  const existing = await db.BookCategory.count();

  if (existing === 0) {
    await db.BookCategory.bulkAdd([
      { name: "Fiction" },
      { name: "Science" },
      { name: "Programming" },
      { name: "History" },
    ]);
  }
};
