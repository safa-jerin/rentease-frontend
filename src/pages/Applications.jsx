import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Applications.css";

function Applications() {

  const [applications, setApplications] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [user, setUser] = useState(null);


  // ==========================================
  // LOAD LOGGED-IN USER
  // ==========================================

  useEffect(() => {

    const savedUser =
      localStorage.getItem("user");


    if (!savedUser) {

      setError(
        "Please log in to view your applications."
      );

      setLoading(false);

      return;
    }


    try {

      const loggedInUser =
        JSON.parse(savedUser);


      console.log(
        "Logged-in user:",
        loggedInUser
      );


      setUser(loggedInUser);


      const role =
        loggedInUser.role?.toUpperCase();


      // ========================================
      // TENANT
      // ========================================

      if (role === "TENANT") {

        loadTenantApplications(
          loggedInUser.id
        );

      }


      // ========================================
      // OWNER
      // ========================================

      else if (role === "OWNER") {

        setError(
          "Owners should view rental applications from the Owner Dashboard."
        );

        setLoading(false);

      }


      // ========================================
      // UNKNOWN
      // ========================================

      else {

        setError(
          "Invalid user role."
        );

        setLoading(false);

      }

    } catch (error) {

      console.error(
        "Invalid saved user:",
        error
      );


      localStorage.removeItem("user");


      setError(
        "Your login session is invalid. Please log in again."
      );


      setLoading(false);

    }

  }, []);


  // ==========================================
  // LOAD TENANT APPLICATIONS
  // ==========================================

  const loadTenantApplications = async (
    tenantId
  ) => {

    try {

      setLoading(true);

      setError("");


      const response =
        await axios.get(
          `http://localhost:8080/applications/tenant/${tenantId}`
        );


      console.log(
        "Tenant applications:",
        response.data
      );


      setApplications(
        response.data
      );

    } catch (error) {

      console.error(
        "Error loading tenant applications:",
        error
      );


      setError(
        "Unable to load your applications."
      );

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (

      <div className="applications-state">

        <div className="loading-icon">
          📋
        </div>

        <h2>
          Loading your applications...
        </h2>

        <p>
          Please wait.
        </p>

      </div>

    );

  }


  // ==========================================
  // ERROR
  // ==========================================

  if (error) {

    return (

      <div className="applications-state">

        <h2>
          {error}
        </h2>


        <Link
          to="/properties"
          className="browse-button"
        >
          Browse Properties
        </Link>

      </div>

    );

  }


  // ==========================================
  // PAGE
  // ==========================================

  return (

    <div className="applications-page">


      {/* ========================================
          HEADER
      ======================================== */}

      <div className="applications-header">

        <div>

          <p className="applications-label">
            MY RENTAL JOURNEY
          </p>


          <h1>
            My Applications
          </h1>


          <p>
            Track the properties you've applied for.
          </p>

        </div>


        <Link
          to="/properties"
          className="browse-button"
        >
          + Browse Properties
        </Link>

      </div>


      {/* ========================================
          SUMMARY
      ======================================== */}

      <div className="application-summary">

        <div className="summary-icon">
          📋
        </div>


        <div>

          <strong>
            {applications.length}
          </strong>


          <span>

            {applications.length === 1
              ? "Application"
              : "Applications"}

          </span>

        </div>

      </div>


      {/* ========================================
          EMPTY
      ======================================== */}

      {applications.length === 0 ? (

        <div className="empty-applications">

          <div className="empty-icon">
            📋
          </div>


          <h2>
            No applications yet
          </h2>


          <p>
            You haven't applied for any properties.
          </p>


          <Link
            to="/properties"
            className="browse-button"
          >
            Explore Properties
          </Link>

        </div>

      ) : (


        /* ======================================
           APPLICATION LIST
        ====================================== */

        <div className="applications-list">

          {applications.map(
            (application) => {

              const property =
                application.property;


              return (

                <div
                  className="application-card"
                  key={application.id}
                >


                  {/* ==================================
                      PROPERTY
                  ================================== */}

                  <div className="application-property">

                    <div className="application-image">
                      🏠
                    </div>


                    <div>

                      <p className="property-type">
                        {property?.propertyType ||
                          "PROPERTY"}
                      </p>


                      <h2>
                        {property?.title ||
                          "Property"}
                      </h2>


                      <p className="application-location">

                        📍{" "}

                        {property?.location ||
                          "Location unavailable"}

                      </p>

                    </div>

                  </div>


                  {/* ==================================
                      APPLICATION INFO
                  ================================== */}

                  <div className="application-info">


                    <div className="info-item">

                      <span>
                        Applied On
                      </span>

                      <strong>
                        {application.applicationDate ||
                          "N/A"}
                      </strong>

                    </div>


                    <div className="info-item">

                      <span>
                        Monthly Rent
                      </span>

                      <strong>

                        ₹
                        {property?.rent
                          ?.toLocaleString("en-IN") ||
                          "N/A"}

                      </strong>

                    </div>


                    <div className="info-item">

                      <span>
                        Message
                      </span>

                      <strong>
                        {application.message ||
                          "No message"}
                      </strong>

                    </div>

                  </div>


                  {/* ==================================
                      STATUS
                  ================================== */}

                  <div className="application-status">

                    <span
                      className={`status-badge ${
                        (
                          application.status ||
                          ""
                        ).toLowerCase()
                      }`}
                    >

                      {application.status}

                    </span>


                    {/* APPROVED */}

                    {application.status ===
                      "APPROVED" && (

                      <p className="approved-text">

                        ✓ Your application
                        was approved.

                      </p>

                    )}


                    {/* REJECTED */}

                    {application.status ===
                      "REJECTED" && (

                      <p className="rejected-text">

                        ✕ Your application
                        was rejected.

                      </p>

                    )}


                    {/* PENDING */}

                    {application.status ===
                      "PENDING" && (

                      <p className="pending-text">

                        ⏳ Waiting for the
                        owner's decision.

                      </p>

                    )}

                  </div>


                  {/* ==================================
                      VIEW PROPERTY
                  ================================== */}

                  {property?.id && (

                    <Link
                      to={`/properties/${property.id}`}
                      className="view-property-button"
                    >
                      View Property
                    </Link>

                  )}

                </div>

              );

            }
          )}

        </div>

      )}

    </div>

  );

}

export default Applications;