import { useNavigate } from "react-router-dom";
import "../styles/signup.css";

function Signup() {
  const navigate = useNavigate();

  const handleSignup = () => {
    navigate("/profile");
  };

  return (
    <div className="page">
      <div className="mobile-container">
        <div className="signup-content">

          <h1>
            Create your
            <br />
            PopX account
          </h1>

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="text"
            placeholder="Phone Number"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <input
            type="text"
            placeholder="Company Name"
          />

          <div className="agency">
            <p>Are you an Agency?</p>

            <label>
              <input
                type="radio"
                name="agency"
                defaultChecked
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                name="agency"
              />
              No
            </label>
          </div>

          <button
            className="create-account-btn"
            onClick={handleSignup}
          >
            Create Account
          </button>

        </div>
      </div>
    </div>
  );
}

export default Signup;