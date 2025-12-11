const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// ROOT CHECK
app.get("/", (req, res) => {
  res.send("Appointments Backend Running!");
});

// TEST DB
app.get("/dbtest", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// ADD APPOINTMENT
app.post("/add-appointment", async (req, res) => {
  const { patient, patient_id, date, time } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO appointments (patient, patient_id, date, time)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [patient, patient_id, date, time]
    );

    res.json({ success: true, appointment: result.rows[0] });
  } catch (error) {
    console.error("INSERT ERROR:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET ALL APPOINTMENTS
app.get("/appointments", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM appointments ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    console.error("FETCH ERROR:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
