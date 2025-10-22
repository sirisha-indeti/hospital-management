import React, { useState } from "react";
import axios from "axios";
import "./style.css";

function Login() {
  const [doctor, setDoctor] = useState({
    name: "",
    age: "",
    gender: "",
    weight: "",
    specialization: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://doc-back.onrender.com/doctors", doctor);
      alert("Doctor added successfully!");
      setDoctor({ name: "", age: "", gender: "", weight: "", specialization: "" });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h2>🔐 Doctor Login</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={doctor.name} onChange={(e) => setDoctor({...doctor, name: e.target.value})} required />
        <input type="number" placeholder="Age" value={doctor.age} onChange={(e) => setDoctor({...doctor, age: e.target.value})} required />
        <input type="text" placeholder="Gender" value={doctor.gender} onChange={(e) => setDoctor({...doctor, gender: e.target.value})} required />
        <input type="text" placeholder="Weight" value={doctor.weight} onChange={(e) => setDoctor({...doctor, weight: e.target.value})} required />
        <input type="text" placeholder="Specialization" value={doctor.specialization} onChange={(e) => setDoctor({...doctor, specialization: e.target.value})} required />
        <button type="submit">Add Doctor</button>
      </form>
    </div>
  );
}

export default Login;



