import React, { useEffect, useState } from "react";
import axios from "axios";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
    address: ""
  });

  const token = localStorage.getItem("token");

  const fetchPatients = async () => {
    const res = await axios.get("http://localhost:5000/api/patients", {
      headers: { Authorization: token }
    });
    setPatients(res.data);
  };

  const addPatient = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/patients", form, {
      headers: { Authorization: token }
    });
    fetchPatients();
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return (
    <div className="container">
      <h2>Patients</h2>
      <form onSubmit={addPatient}>
        <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Age" onChange={(e) => setForm({ ...form, age: e.target.value })} />
        <input placeholder="Gender" onChange={(e) => setForm({ ...form, gender: e.target.value })} />
        <input placeholder="Contact" onChange={(e) => setForm({ ...form, contact: e.target.value })} />
        <input placeholder="Address" onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <button>Add Patient</button>
      </form>

      <ul>
        {patients.map((p) => (
          <li key={p._id}>{p.name} - {p.gender} - {p.contact}</li>
        ))}
      </ul>
    </div>
  );
}

export default Patients;