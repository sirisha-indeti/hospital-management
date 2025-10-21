import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    axios.get("https://doc-back.onrender.com/doctors")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error("Error fetching doctors:", err));
  }, []);

  return (
    <div>
      <h2>Doctors List</h2>
      {doctors.map((d) => (
        <div key={d._id}>
          <h4>{d.name}</h4>
          <p>Specialization: {d.specialization}</p>
          <p>Experience: {d.experience} years</p>
          <hr />
        </div>
      ))}
    </div>
  );
}


