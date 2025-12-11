require("dotenv").config();
const pool = require("./db");

async function setup() {
  try {
    await pool.query(`DROP TABLE IF EXISTS bookings;`);
    await pool.query(`DROP TABLE IF EXISTS shows;`);

    await pool.query(`
      CREATE TABLE shows (
        id SERIAL PRIMARY KEY,
        name TEXT,
        total_seats INT
      );
    `);

    await pool.query(`
      CREATE TABLE bookings (
        id SERIAL PRIMARY KEY,
        show_id INT REFERENCES shows(id),
        seat_number INT,
        status TEXT
      );
    `);

    console.log("Tables created successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

setup();
