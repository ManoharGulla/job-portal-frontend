import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import StudentRegister from "./components/StudentRegister";
import StudentLogin from "./components/StudentLogin";

function App() {
  return (
    <Router>
      <div>
        <h1>Job Portal</h1>
        <nav>
          <ul>
            <li>
              <Link to="/register">Student Register</Link>
            </li>
            <li>
              <Link to="/login">Student Login</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/register" element={<StudentRegister />} />
          <Route path="/login" element={<StudentLogin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;