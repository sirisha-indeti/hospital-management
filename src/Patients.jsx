import React, { useEffect, useState } from "react";
import axios from "axios";
import "./style.css";

function Patients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    axios.get("https://doc-back.onrender.com/patients")
      .then(res => setPatients(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h2>🧑‍⚕️ Patients Information</h2>
      <div className="card-container">
        {patients.map((p, i) => (
          <div key={i} className="card">
            <h3>{p.name}</h3>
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

export default Patients;

