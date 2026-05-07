import React, { useEffect, useState } from "react";
import axios from "axios";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ name: "", specialization: "", experience: "", contact: "" });

  const token = localStorage.getItem("token");

  const fetchDoctors = async () => {
    const res = await axios.get("http://localhost:5000/api/doctors");
    setDoctors(res.data);
  };

  const addDoctor = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/doctors", form, {
      headers: { Authorization: token }
    });
    fetchDoctors();
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <div className="container">
      <h2>Doctors</h2>
      <form onSubmit={addDoctor}>
        <input placeholder="Doctor Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Specialization" onChange={(e) => setForm({ ...form, specialization: e.target.value })} />
        <input placeholder="Experience" onChange={(e) => setForm({ ...form, experience: e.target.value })} />
        <input placeholder="Contact" onChange={(e) => setForm({ ...form, contact: e.target.value })} />
        <button>Add Doctor</button>
      </form>

      <ul>
        {doctors.map((doc) => (
          <li key={doc._id}>{doc.name} - {doc.specialization}</li>
        ))}
      </ul>
    </div>
  );
}

export default Doctors;