import React from "react";

export default function Profile({ fullName, age, profession }) {
  return (
    <div style={{ border: "1px solid #444", padding: "10px", marginTop: "20px" }}>
      <h2>Nom : {fullName}</h2>
      <p>Âge : {age}</p>
      <p>Profession : {profession}</p>
    </div>
  );
}
