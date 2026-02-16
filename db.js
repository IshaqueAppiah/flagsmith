import sqlite3 from 'sqlite3'
const db = new sqlite3.Database('./database.sqlite')

db.serialize(()=>{
    db.run(
        `
        CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      feature_name TEXT,
      action TEXT,
      user TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
        `
    )
})

export default db