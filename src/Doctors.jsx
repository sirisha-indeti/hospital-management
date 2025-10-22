import React, { useEffect, useState } from "react";
import axios from "axios";
import "./style.css";

function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    axios.get("https://doc-back.onrender.com/doctors")
      .then(res => setDoctors(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h2>👨‍⚕️ Doctors Information</h2>
      <div className="card-container">
        {doctors.map((d, i) => (
          <div key={i} className="card">
            <h3>{d.name}</h3>
            <p><b>Specialization:</b> {d.specialization}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;



