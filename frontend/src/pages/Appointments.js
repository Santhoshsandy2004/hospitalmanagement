import React, { useEffect, useState } from "react";
import axios from "axios";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    patientName: "",
    doctorName: "",
    date: "",
    time: "",
    symptoms: ""
  });

  const token = localStorage.getItem("token");

  const fetchAppointments = async () => {
    const res = await axios.get("http://localhost:5000/api/appointments", {
      headers: { Authorization: token }
    });
    setAppointments(res.data);
  };

  const bookAppointment = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/appointments", form, {
      headers: { Authorization: token }
    });
    fetchAppointments();
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div className="container">
      <h2>Appointments</h2>
      <form onSubmit={bookAppointment}>
        <input placeholder="Patient Name" onChange={(e) => setForm({ ...form, patientName: e.target.value })} />
        <input placeholder="Doctor Name" onChange={(e) => setForm({ ...form, doctorName: e.target.value })} />
        <input type="date" onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <input type="time" onChange={(e) => setForm({ ...form, time: e.target.value })} />
        <input placeholder="Symptoms" onChange={(e) => setForm({ ...form, symptoms: e.target.value })} />
        <button>Book Appointment</button>
      </form>

      <ul>
        {appointments.map((a) => (
          <li key={a._id}>{a.patientName} booked with {a.doctorName} on {a.date} at {a.time}</li>
        ))}
      </ul>
    </div>
  );
}

export default Appointments;