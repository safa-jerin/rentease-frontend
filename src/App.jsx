import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link
} from "react-router-dom";

import "./App.css";

import Login from "./pages/Login";
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";
import Applications from "./pages/Applications";
import OwnerApplications from "./pages/OwnerApplications";
import Favorites from "./pages/Favorites";
import OwnerMessages from "./pages/OwnerMessages";


function Home() {

  return (
    <div className="app">

      {/* ==========================================
          NAVBAR
      ========================================== */}

      <nav className="navbar">

        <div className="logo">
          Rent<span>Ease</span>
        </div>


        <div className="nav-links">

          <Link to="/home">
            Home
          </Link>

          <Link to="/properties">
            Properties
          </Link>

          <Link to="/favorites">
            ❤️ Favorites
          </Link>

          <Link to="/applications">
            My Applications
          </Link>

          <a href="#how">
            How It Works
          </a>

          <a href="#about">
            About
          </a>

        </div>


        <div className="nav-actions">

          <Link
            to="/login"
            className="login-btn"
          >
            Log in
          </Link>

          <Link
            to="/login"
            className="signup-btn"
          >
            Get Started
          </Link>

        </div>

      </nav>


      {/* ==========================================
          HERO
      ========================================== */}

      <section className="hero">

        <div className="hero-content">

          <div className="badge">
            ✦ SMART RENTAL PLATFORM
          </div>


          <h1>
            Find a place
            <br />
            <span>
              you'll love to live in.
            </span>
          </h1>


          <p className="hero-description">
            Discover homes that match your lifestyle,
            budget, and preferences — all in one simple
            platform.
          </p>


          <Link
            to="/properties"
            className="search-btn"
          >
            Explore Properties
          </Link>

        </div>

      </section>


      {/* ==========================================
          FEATURES
      ========================================== */}

      <section
        className="features"
        id="how"
      >

        <div className="section-heading">

          <p>
            WHY RENTEASE
          </p>

          <h2>
            Renting made
            <span>
              simpler.
            </span>
          </h2>

        </div>


        <div className="feature-grid">


          <div className="feature-card">

            <div className="feature-icon">
              ⌕
            </div>

            <h3>
              Smart Matching
            </h3>

            <p>
              Find properties based on your
              preferences.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              ♡
            </div>

            <h3>
              Save Favorites
            </h3>

            <p>
              Keep track of properties you love.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              ✓
            </div>

            <h3>
              Easy Applications
            </h3>

            <p>
              Apply for rental properties easily.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              ₹
            </div>

            <h3>
              Payment Tracking
            </h3>

            <p>
              Keep your rental payments organized.
            </p>

          </div>

        </div>

      </section>


      {/* ==========================================
          FOOTER
      ========================================== */}

      <footer id="about">

        <div className="footer-logo">
          Rent<span>Ease</span>
        </div>

        <p>
          A smarter way to find, manage and rent
          properties.
        </p>

      </footer>

    </div>
  );
}


function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* ========================================
            ROOT
        ======================================== */}

        <Route
          path="/"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />


        {/* ========================================
            LOGIN
        ======================================== */}

        <Route
          path="/login"
          element={
            <Login />
          }
        />


        {/* ========================================
            HOME
        ======================================== */}

        <Route
          path="/home"
          element={
            <Home />
          }
        />


        {/* ========================================
            ALL / OWNER PROPERTIES
        ======================================== */}

        <Route
          path="/properties"
          element={
            <Properties />
          }
        />


        {/* ========================================
            PROPERTY DETAILS
        ======================================== */}

        <Route
          path="/properties/:id"
          element={
            <PropertyDetails />
          }
        />


        {/* ========================================
            TENANT APPLICATIONS
        ======================================== */}

        <Route
          path="/applications"
          element={
            <Applications />
          }
        />


        {/* ========================================
            TENANT FAVORITES
        ======================================== */}

        <Route
          path="/favorites"
          element={
            <Favorites />
          }
        />


        {/* ========================================
            OWNER APPLICATIONS
        ======================================== */}

        <Route
          path="/owner-applications"
          element={
            <OwnerApplications />
          }
        />


        {/* ========================================
            OWNER MESSAGES
        ======================================== */}

        <Route
          path="/owner-messages"
          element={
            <OwnerMessages />
          }
        />


        {/* ========================================
            UNKNOWN ROUTE
        ======================================== */}

        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}


export default App;