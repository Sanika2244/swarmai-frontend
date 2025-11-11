import React, { useState } from "react";
import "./App.css";
import LogoUploader from "./components/LogoUploader";
import DroneScene from "./components/DroneScene";

function App() {
  const [formationData, setFormationData] = useState(null);

  return (
    <div className="App">
      <h1>Drone Formation Simulator</h1>
      {!formationData ? (
        <LogoUploader setFormationData={setFormationData} />
      ) : (
        <DroneScene formationData={formationData} />
      )}
    </div>
  );
}

export default App;

