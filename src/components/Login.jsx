import { useState } from "react";
import { Navigate } from "react-router-dom";

export default function Login({ onLogin, redirectPath }) {
  const [loggedIn, setLoggedIn] = useState(false);
   const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(); 
    setLoggedIn(true);
  };

  if (loggedIn) {
    return <Navigate to={redirectPath} replace />;
  }

  return (
    <div className="container mt-5">
      <h2>Login</h2>

      <form onSubmit={handleSubmit} className="mt-3">

        <div className="mb-3">
          <label>Login</label>
          <input className="form-control" type="text" required />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input className="form-control" type="password" required />
        </div>

        <button className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
}
