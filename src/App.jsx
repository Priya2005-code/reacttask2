import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import StudentLogin from "./pages/StudentLogin";
import TrainerLogin from "./pages/TrainerLogin";
import StudentDetails from "./pages/StudentDetails";
import TrainerDetails from "./pages/TrainerDetails";

function App() {
  const [studentId, setStudentId] = useState("");
  const [trainerId, setTrainerId] = useState("");

  return (
    <BrowserRouter>
      <nav>
        <h2>React Props and Routing Task</h2>

        <Link to="/">Home</Link> |{" "}
        <Link to="/student-login">Student Login</Link> |{" "}
        <Link to="/trainer-login">Trainer Login</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/student-login"
          element={
            <StudentLogin setStudentId={setStudentId}>
              <p>Welcome Student</p>
            </StudentLogin>
          }
        />

        <Route
          path="/trainer-login"
          element={
            <TrainerLogin setTrainerId={setTrainerId}>
              <p>Welcome Trainer</p>
            </TrainerLogin>
          }
        />

        <Route
          path="/student-details"
          element={<StudentDetails id={studentId} />}
        />

        <Route
          path="/trainer-details"
          element={<TrainerDetails id={trainerId} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;