import React from "react";
import Navbar from "../components/Navbar";

function EmergencyHelp() {
  const resources = [
    {
      name: "AASRA",
      contact: "+91 9820466726"
    },
    {
      name: "NIMHANS",
      contact: "080-46110007"
    },
    {
      name: "Sneha Foundation",
      contact: "044-24640050"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>Emergency Help</h1>

        <div className="feature-grid">
          {resources.map((item, index) => (
            <div key={index} className="card">
              <h3>{item.name}</h3>
              <p>{item.contact}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default EmergencyHelp;