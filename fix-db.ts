import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('./database.sqlite');
db.serialize(() => {
  db.run('DROP TABLE IF EXISTS raw_materials_backup', (err) => {
    if (err) console.error(err);
    else console.log('Dropped raw_materials_backup');
  });
  db.run('DROP TABLE IF EXISTS production_orders_backup', (err) => {
    if (err) console.error(err);
    else console.log('Dropped production_orders_backup');
  });
  db.run('DROP TABLE IF EXISTS purchase_orders_backup', (err) => {
    if (err) console.error(err);
    else console.log('Dropped purchase_orders_backup');
  });
});
