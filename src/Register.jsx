import React, { useState } from "react";
import axios from "axios";
import "./style.css";

function Register() {
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    disease: "",
    doctor: { name: "", specialization: "" }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://doc-back.onrender.com/patients", patient);
      alert("Patient added successfully!");
      setPatient({ name: "", age: "", gender: "", disease: "", doctor: { name: "", specialization: "" } });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h2>📝 Register Patient</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={patient.name} onChange={(e) => setPatient({...patient, name: e.target.value})} required />
        <input type="number" placeholder="Age" value={patient.age} onChange={(e) => setPatient({...patient, age: e.target.value})} required />
        <input type="text" placeholder="Gender" value={patient.gender} onChange={(e) => setPatient({...patient, gender: e.target.value})} required />
        <input type="text" placeholder="Disease" value={patient.disease} onChange={(e) => setPatient({...patient, disease: e.target.value})} required />
        <input type="text" placeholder="Doctor Name" value={patient.doctor.name} onChange={(e) => setPatient({...patient, doctor: {...patient.doctor, name: e.target.value}})} required />
        <input type="text" placeholder="Specialization" value={patient.doctor.specialization} onChange={(e) => setPatient({...patient, doctor: {...patient.doctor, specialization: e.target.value}})} required />
        <button type="submit">Register Patient</button>
      </form>
    </div>
  );
}

export default Register;

