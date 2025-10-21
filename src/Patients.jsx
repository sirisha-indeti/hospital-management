import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Patients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    axios.get("https://doc-back.onrender.com/patients")
      .then((res) => setPatients(res.data))
      .catch((err) => console.error("Error fetching patients:", err));
  }, []);

  return (
    <div>
      <h2>All Patients</h2>
      {patients.map((p) => (
        <div key={p._id}>
          <h4>{p.name}</h4>
          <p>Age: {p.age}</p>
          <p>Disease: {p.disease}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
