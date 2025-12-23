const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// --------- DATABASE (MongoDB Concept) ----------
let appointments = [];

// --------- API: Book Appointment ----------
app.post("/api/appointments", (req, res) => {
  const { patientName, doctorName, date } = req.body;

  if (!patientName || !doctorName || !date) {
    return res.status(400).json({ message: "All fields required" });
  }

  const appointment = {
    id: Date.now(),
    patientName,
    doctorName,
    date,
  };

  appointments.push(appointment);
  res.json({ message: "Appointment Booked", appointment });
});

// --------- API: Get Appointments ----------
app.get("/api/appointments", (req, res) => {
  res.json(appointments);
});

// --------- FRONTEND (React) ----------
app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>Doctor Appointment Booking</title>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/axios/dist/axios.min.js"></script>
  <style>
    body { font-family: Arial; background:#f4f4f4; padding:40px; }
    .box { background:#fff; padding:20px; max-width:400px; margin:auto; }
    input, select, button { width:100%; padding:10px; margin-top:10px; }
    button { background:#007bff; color:white; border:none; }
    .card { background:#eee; padding:10px; margin-top:10px; }
  </style>
</head>
<body>
  <div id="root"></div>

  <script>
    const { useState, useEffect } = React;

    function App() {
      const [patientName, setPatientName] = useState("");
      const [doctorName, setDoctorName] = useState("");
      const [date, setDate] = useState("");
      const [appointments, setAppointments] = useState([]);

      const loadAppointments = async () => {
        const res = await axios.get("/api/appointments");
        setAppointments(res.data);
      };

      useEffect(() => { loadAppointments(); }, []);

      const bookAppointment = async () => {
        await axios.post("/api/appointments", {
          patientName, doctorName, date
        });
        setPatientName("");
        setDoctorName("");
        setDate("");
        loadAppointments();
      };

      return (
        React.createElement("div", { className: "box" },
          React.createElement("h2", null, "Doctor Appointment"),

          React.createElement("input", {
            placeholder: "Patient Name",
            value: patientName,
            onChange: e => setPatientName(e.target.value)
          }),

          React.createElement("select", {
            value: doctorName,
            onChange: e => setDoctorName(e.target.value)
          },
            React.createElement("option", { value: "" }, "Select Doctor"),
            React.createElement("option", { value: "Dr. Sharma" }, "Dr. Sharma"),
            React.createElement("option", { value: "Dr. Verma" }, "Dr. Verma"),
            React.createElement("option", { value: "Dr. Khan" }, "Dr. Khan")
          ),

          React.createElement("input", {
            type: "date",
            value: date,
            onChange: e => setDate(e.target.value)
          }),

          React.createElement("button", { onClick: bookAppointment }, "Book Appointment"),

          React.createElement("h3", null, "Appointments"),
          appointments.map(a =>
            React.createElement("div", { key: a.id, className: "card" },
              a.patientName + " | " + a.doctorName + " | " + a.date
            )
          )
        )
      );
    }

    ReactDOM.createRoot(document.getElementById("root"))
      .render(React.createElement(App));
  </script>
</body>
</html>
  `);
});

// --------- SERVER ----------
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});

