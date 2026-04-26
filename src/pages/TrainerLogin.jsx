import { useState } from "react";
import { useNavigate } from "react-router-dom";

function TrainerLogin({ setTrainerId, children }) {
  const [inputId, setInputId] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    setTrainerId(inputId);
    navigate("/trainer-details");
  };

  return (
    <div>
      <h1>Trainer Login</h1>

      {children}

      <input
        type="text"
        placeholder="Enter Trainer ID"
        value={inputId}
        onChange={(e) => setInputId(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default TrainerLogin;