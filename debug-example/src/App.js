import React, { useState } from "react";
import Profile from "./Profile";

function App() {
  const [name, setName] = useState(); //  PROBLÈME: pas de valeur par défaut

  const user = {
    fullname: "John Doe", //  PROBLÈME: le composant attend fullName !
    age: 28,
    job: "Developer"
  };

  return (
    <div>
      <h1>Debug Example</h1>

      {/* PROBLÈME: on passe name au lieu de fullName */}
      <Profile fullName={name} age={user.age} profession={user.job} />

      {/* PROBLÈME: le bouton ne met pas à jour correctement le state */}
      <button onClick={() => setName()}>Set Name</button>
    </div>
  );
}

export default App;
