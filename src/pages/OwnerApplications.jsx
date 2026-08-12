import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./OwnerApplications.css";

function OwnerApplications() {

  const [applications, setApplications] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // ==========================================
  // GET LOGGED-IN OWNER
  // ==========================================

  const getOwnerId = () => {

    const savedUser =
      localStorage.getItem("user");

    if (!savedUser) {
      return null;
    }

    try {

      const user =
        JSON.parse(savedUser);

      if (
        user.role?.toUpperCase() !==
        "OWNER"
      ) {
        return null;
      }

      return user.id;

    } catch (err) {

      console.error(
        "Invalid saved user:",
        err
      );

      return null;
    }
  };


  // ==========================================
  // LOAD APPLICATIONS
  // ==========================================

  useEffect(() => {

    loadApplications();

  }, []);


  const loadApplications = async () => {

    try {

      setLoading(true);

      setError("");


      const ownerId =
        getOwnerId();


      if (!ownerId) {

        setError(
          "Please log in as an owner."
        );

        setLoading(false);

        return;
      }


      const response =
        await axios.get(
          `http://localhost:8080/applications/owner/${ownerId}`
        );


      console.log(
        "Owner applications:",
        response.data
      );


      setApplications(
        response.data
      );

    } catch (err) {

      console.error(
        "Error loading applications:",
        err
      );

      setError(
        "Unable to load applications."
      );

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // UPDATE APPLICATION STATUS
  // ==========================================

  const updateStatus = async (
    applicationId,
    newStatus
  ) => {

    try {

      await axios.put(

        `http://localhost:8080/applications/${applicationId}/status`,

        null,

        {
          params: {
            status: newStatus
          }
        }

      );


      await loadApplications();

    } catch (err) {

      console.error(
        "Error updating application:",
        err
      );

      alert(
        "Unable to update application status."
      );

    }

  };


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (

      <div className="owner-page">

        <div className="loading-box">

          <div className="loading-icon">
            ⌛
          </div>

          <h2>
            Loading applications...
          </h2>

          <p>
            Please wait.
          </p>

        </div>

      </div>

    );

  }


  // ==========================================
  // ERROR
  // ==========================================

  if (error) {

    return (

      <div className="owner-page">

        <div className="error-box">

          <h2>
            {error}
          </h2>

          <button
            className="retry-button"
            onClick={loadApplications}
          >
            Try Again
          </button>

        </div>

      </div>

    );

  }


  // ==========================================
  // PAGE
  // ==========================================

  return (

    <div className="owner-page">


      {/* ========================================
          HEADER
      ======================================== */}

      <div className="owner-header">

        <div>

          <p className="owner-eyebrow">
            OWNER DASHBOARD
          </p>

          <h1>
            Rental Applications
          </h1>

          <p className="owner-subtitle">
            Review and manage applications
            for your properties.
          </p>

        </div>


        {/* ======================================
            OWNER NAVIGATION
        ====================================== */}

        <div
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "center",
            flexWrap: "wrap"
          }}
        >

          <Link
            to="/owner-messages"
            className="browse-button"
          >
            📩 Messages
          </Link>


          <Link
            to="/properties"
            className="browse-button"
          >
            Browse Properties
          </Link>

        </div>

      </div>


      {/* ========================================
          TOTAL APPLICATIONS
      ======================================== */}

      <div className="applications-summary">

        <div className="summary-icon">
          📋
        </div>

        <div>

          <strong>
            {applications.length}
          </strong>

          <span>
            Total Applications
          </span>

        </div>

      </div>


      {/* ========================================
          NO APPLICATIONS
      ======================================== */}

      {applications.length === 0 ? (

        <div className="empty-box">

          <div className="empty-icon">
            📬
          </div>

          <h2>
            No applications yet
          </h2>

          <p>
            You don't have any rental
            applications for your properties.
          </p>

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

              const tenant =
                application.tenant;


              return (

                <div
                  className="application-card"
                  key={application.id}
                >


                  {/* ==================================
                      PROPERTY
                  ================================== */}

                  <div className="application-property">

                    <div className="property-image">
                      🏠
                    </div>

                    <div className="property-info">

                      <p className="property-type">
                        {property?.propertyType ||
                          "PROPERTY"}
                      </p>

                      <h2>
                        {property?.title ||
                          "Property"}
                      </h2>

                      <p className="property-location">
                        📍{" "}
                        {property?.location ||
                          "Unknown location"}
                      </p>

                    </div>

                  </div>


                  {/* ==================================
                      TENANT INFORMATION
                  ================================== */}

                  <div className="tenant-info">

                    <div className="info-item">

                      <span>
                        TENANT
                      </span>

                      <strong>
                        {tenant?.name ||
                          "Unknown tenant"}
                      </strong>

                    </div>


                    <div className="info-item">

                      <span>
                        EMAIL
                      </span>

                      <strong>
                        {tenant?.email ||
                          "No email"}
                      </strong>

                    </div>


                    <div className="info-item">

                      <span>
                        APPLIED ON
                      </span>

                      <strong>
                        {application.applicationDate}
                      </strong>

                    </div>


                    <div className="info-item">

                      <span>
                        MONTHLY RENT
                      </span>

                      <strong>
                        ₹
                        {property?.rent?.toLocaleString(
                          "en-IN"
                        )}
                      </strong>

                    </div>

                  </div>


                  {/* ==================================
                      MESSAGE
                  ================================== */}

                  <div className="application-message">

                    <span>
                      MESSAGE
                    </span>

                    <p>
                      {application.message ||
                        "No message provided."}
                    </p>

                  </div>


                  {/* ==================================
                      STATUS + ACTIONS
                  ================================== */}

                  <div className="application-actions">

                    <div>

                      <span
                        className={
                          `status-badge ${
                            application.status
                              ?.toLowerCase()
                          }`
                        }
                      >
                        {application.status}
                      </span>


                      {application.status ===
                        "APPROVED" && (

                        <p className="status-message approved-message">
                          ✓ Application approved
                        </p>

                      )}


                      {application.status ===
                        "REJECTED" && (

                        <p className="status-message rejected-message">
                          ✕ Application rejected
                        </p>

                      )}


                      {application.status ===
                        "PENDING" && (

                        <p className="status-message pending-message">
                          Waiting for your decision
                        </p>

                      )}

                    </div>


                    {/* ==================================
                        BUTTONS
                    ================================== */}

                    {application.status ===
                      "PENDING" && (

                      <div className="action-buttons">

                        <button
                          className="approve-button"
                          onClick={() =>
                            updateStatus(
                              application.id,
                              "APPROVED"
                            )
                          }
                        >
                          ✓ Approve
                        </button>


                        <button
                          className="reject-button"
                          onClick={() =>
                            updateStatus(
                              application.id,
                              "REJECTED"
                            )
                          }
                        >
                          ✕ Reject
                        </button>

                      </div>

                    )}

                  </div>

                </div>

              );

            }
          )}

        </div>

      )}

    </div>

  );

}

export default OwnerApplications;