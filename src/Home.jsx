import React, { useEffect, useState } from "react";
import axios from "axios";
import "./style.css";

function Home() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    fetchPatients();
  }, []);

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
