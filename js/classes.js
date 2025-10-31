// Class definitions for database handling
export default class ProductDB {
  // Create and return a Dexie instance configured with the given stores
  static create(dbname, tableSchema){
    const db = new Dexie(dbname);
    db.version(1).stores(tableSchema);
    db.open();
    return db;
  }
}
