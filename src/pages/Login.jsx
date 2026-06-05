import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/profile");
  };

  return (
    <div className="page">
      <div className="mobile-container">
        <div className="login-content">

          <h1>
            Signin to your
            <br />
            PopX account
          </h1>

          <p>
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>

          <input
            type="email"
            placeholder="Enter email address"
          />

          <input
            type="password"
            placeholder="Enter password"
          />

          <button
            className="login-main-btn"
            onClick={handleLogin}
          >
            Login
          </button>

        </div>
      </div>
    </div>
  );
}

export default Login;