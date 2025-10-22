import React, { useEffect, useState } from "react";
import axios from "axios";
import "./style.css";

function Home() {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    fetchDoctors();
    fetchPatients();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("https://doc-back.onrender.com/doctors");
      setDoctors(res.data);
    } catch (err) {
      console.error("Error fetching doctors", err);
    }
  };

  const fetchPatients = async () => {
    try {
      const res = await axios.get("https://doc-back.onrender.com/patients");
      setPatients(res.data);
    } catch (err) {
      console.error("Error fetching patients", err);
    }
  };

  return (
    <div className="container">
      <h2>🏠 Home - Hospital Overview</h2>

      <h3>👨‍⚕️ Doctors List</h3>
      <div className="card-container">
        {doctors.map((d, i) => (
          <div key={i} className="card">
            <h4>{d.name}</h4>
            <p><b>Specialization:</b> {d.specialization}</p>
          </div>
        ))}
      </div>

      <h3>🧑‍🤝‍🧑 Patients List</h3>
      <div className="card-container">
        {patients.map((p, i) => (
          <div key={i} className="card">
            <h4>{p.name}</h4>
            <p><b>Age:</b> {p.age}</p>
            <p><b>Gender:</b> {p.gender}</p>
            <p><b>Disease:</b> {p.disease}</p>
            <p><b>Doctor:</b> {p.doctor.name}</p>
            <p><b>Specialization:</b> {p.doctor.specialization}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
