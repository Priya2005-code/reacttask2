import { useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentLogin({ setStudentId, children }) {
  const [inputId, setInputId] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    setStudentId(inputId);
    navigate("/student-details");
  };

  return (
    <div>
      <h1>Student Login</h1>

      {children}

      <input
        type="text"
        placeholder="Enter Student ID"
        value={inputId}
        onChange={(e) => setInputId(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default StudentLogin;