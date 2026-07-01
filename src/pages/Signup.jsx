import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://login-backend2-unnt.onrender.com/pages/register",
        user
      );

      alert(res.data.msg);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        navigate("/");
      }
    } catch (err) {
      alert("Registration Failed");
      console.log(err);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <>
    <h1>Create Account ✨</h1>
    <p
        style={{
            textAlign: "center",
            color: "white",
            marginBottom: "30px"
        }}
    >
        Register to get started
    </p>
</>

        <form onSubmit={handleSignup}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={user.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Register</button>
        </form>

        <p>
          Already have an account?{" "}
          <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;