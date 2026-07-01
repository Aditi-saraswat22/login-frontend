import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Welcome 🎉</h1>

        <h3>You have logged in successfully.</h3>

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Home;