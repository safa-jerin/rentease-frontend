import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("TENANT");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8080/auth/login",
        {
          email: email.trim(),
          password: password,
          role: role
        }
      );

      console.log("LOGIN SUCCESS:", response.data);

      // Save logged-in user
      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

      const loggedInUser = response.data;

      const actualRole = loggedInUser.role?.toUpperCase();

      // Make sure selected role matches database role
      if (actualRole !== role) {
        setError(
          `This account is registered as ${actualRole}, not ${role}.`
        );
        return;
      }

      // OWNER
      if (actualRole === "OWNER") {
        navigate("/owner-applications");
      }

      // TENANT
      else if (actualRole === "TENANT") {
        navigate("/properties");
      }

      else {
        setError("Unknown user role.");
      }

    } catch (error) {
      console.error("LOGIN ERROR:", error);

      if (error.response) {
        if (typeof error.response.data === "string") {
          setError(error.response.data);
        } else if (error.response.data?.message) {
          setError(error.response.data.message);
        } else {
          setError("Invalid email, password or role.");
        }
      } else {
        setError(
          "Cannot connect to the backend. Make sure Spring Boot is running."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-container">

        {/* LEFT SIDE */}

        <div className="login-brand">

          <div className="login-logo">
            Rent<span>Ease</span>
          </div>

          <p className="login-tagline">
            Find a place you'll love to live in.
          </p>

          <div className="login-house">
            🏠
          </div>

          <p className="login-description">
            A smarter way to find, manage and rent properties.
          </p>

        </div>


        {/* RIGHT SIDE */}

        <div className="login-card">

          <Link
            to="/"
            className="back-home"
          >
            ← Back to Home
          </Link>


          <div className="login-heading">

            <p className="login-label">
              WELCOME BACK
            </p>

            <h1>
              Log in to RentEase
            </h1>

            <p>
              Access your rental dashboard.
            </p>

          </div>


          <form onSubmit={handleLogin}>

            {/* EMAIL */}

            <div className="form-group">

              <label htmlFor="email">
                Email
              </label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
              />

            </div>


            {/* PASSWORD */}

            <div className="form-group">

              <label htmlFor="password">
                Password
              </label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
              />

            </div>


            {/* LOGIN AS */}

            <div className="form-group">

              <label htmlFor="role">
                Login as
              </label>

              <select
                id="role"
                value={role}
                onChange={(event) =>
                  setRole(event.target.value)
                }
              >

                <option value="TENANT">
                  Tenant
                </option>

                <option value="OWNER">
                  Owner
                </option>

              </select>

            </div>


            {/* ERROR */}

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading
                ? "Logging in..."
                : "Log In"}
            </button>

          </form>


          <p className="login-footer">

            Don't have an account?{" "}

            <span>
              Sign up coming soon
            </span>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;