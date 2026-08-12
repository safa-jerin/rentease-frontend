import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import "./PropertyDetails.css";

function PropertyDetails() {

  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // APPLICATION
  // ==========================================

  const [applying, setApplying] = useState(false);

  const [applicationMessage, setApplicationMessage] =
    useState("");

  const [applicationSuccess, setApplicationSuccess] =
    useState("");

  const [applicationError, setApplicationError] =
    useState("");

  // ==========================================
  // APPLICATION DETAILS
  // ==========================================

  const [peopleCount, setPeopleCount] = useState(1);

  const [applicantName, setApplicantName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [occupation, setOccupation] =
    useState("");

  const [moveInDate, setMoveInDate] =
    useState("");

  // ==========================================
  // CONTACT OWNER
  // ==========================================

  const [showContact, setShowContact] =
    useState(false);

  const [contactMessage, setContactMessage] =
    useState("");

  const [contactError, setContactError] =
    useState("");

  const [contactSuccess, setContactSuccess] =
    useState("");

  const [sendingMessage, setSendingMessage] =
    useState(false);

  // ==========================================
  // LOGGED-IN USER
  // ==========================================

  const [loggedInUser, setLoggedInUser] =
    useState(null);

  // ==========================================
  // LOAD LOGGED-IN USER
  // ==========================================

  useEffect(() => {

    const savedUser =
      localStorage.getItem("user");

    if (savedUser) {

      try {

        const user =
          JSON.parse(savedUser);

        console.log(
          "Logged-in user:",
          user
        );

        setLoggedInUser(user);

        // Automatically fill known details

        setApplicantName(
          user.name || ""
        );

        setPhone(
          user.phone || ""
        );

      } catch (err) {

        console.error(
          "Invalid saved user:",
          err
        );

      }

    }

  }, []);

  // ==========================================
  // LOAD PROPERTY
  // ==========================================

  useEffect(() => {

    axios
      .get(
        `http://localhost:8080/properties/${id}`
      )

      .then((response) => {

        console.log(
          "Property received:",
          response.data
        );

        setProperty(response.data);
        setLoading(false);

      })

      .catch((err) => {

        console.error(
          "Error loading property:",
          err
        );

        setError(
          "Unable to load property."
        );

        setLoading(false);

      });

  }, [id]);

  // ==========================================
  // INCREASE PEOPLE
  // ==========================================

  const increasePeople = () => {

    setPeopleCount(
      (current) => current + 1
    );

  };

  // ==========================================
  // DECREASE PEOPLE
  // ==========================================

  const decreasePeople = () => {

    setPeopleCount(
      (current) =>
        Math.max(1, current - 1)
    );

  };

  // ==========================================
  // APPLY FOR PROPERTY
  // ==========================================

  const handleApply = async () => {

    setApplicationSuccess("");
    setApplicationError("");

    // ------------------------------------------
    // LOGIN CHECK
    // ------------------------------------------

    if (!loggedInUser) {

      setApplicationError(
        "Please log in before applying."
      );

      return;

    }

    // ------------------------------------------
    // TENANT CHECK
    // ------------------------------------------

    if (
      loggedInUser.role?.toUpperCase() !==
      "TENANT"
    ) {

      setApplicationError(
        "Only tenants can apply for properties."
      );

      return;

    }

    // ------------------------------------------
    // NAME CHECK
    // ------------------------------------------

    if (!applicantName.trim()) {

      setApplicationError(
        "Please enter your name."
      );

      return;

    }

    // ------------------------------------------
    // PHONE CHECK
    // ------------------------------------------

    if (!phone.trim()) {

      setApplicationError(
        "Please enter your phone number."
      );

      return;

    }

    // ------------------------------------------
    // OCCUPATION CHECK
    // ------------------------------------------

    if (!occupation.trim()) {

      setApplicationError(
        "Please enter your occupation."
      );

      return;

    }

    // ------------------------------------------
    // MOVE-IN DATE CHECK
    // ------------------------------------------

    if (!moveInDate) {

      setApplicationError(
        "Please select your preferred move-in date."
      );

      return;

    }

    setApplying(true);

    try {

      // ----------------------------------------
      // COMBINE APPLICATION DETAILS
      // ----------------------------------------

      const formattedMessage = `
Applicant Name: ${applicantName.trim()}

Phone Number: ${phone.trim()}

Occupation: ${occupation.trim()}

Number of People Staying: ${peopleCount}

Preferred Move-in Date: ${moveInDate}

Message to Owner:
${
  applicationMessage.trim() ||
  "I am interested in renting this property."
}
      `.trim();

      // ----------------------------------------
      // SEND APPLICATION
      // ----------------------------------------

      const response =
        await axios.post(
          "http://localhost:8080/applications",
          {
            tenantId: loggedInUser.id,

            propertyId: Number(id),

            message: formattedMessage
          }
        );

      console.log(
        "Application created:",
        response.data
      );

      // ----------------------------------------
      // SUCCESS
      // ----------------------------------------

      setApplicationSuccess(
        "Application submitted successfully!"
      );

      // Reset application fields

      setPeopleCount(1);

      setOccupation("");

      setMoveInDate("");

      setApplicationMessage("");

    } catch (err) {

      console.error(
        "Application error:",
        err
      );

      if (
        err.response &&
        err.response.data
      ) {

        setApplicationError(

          typeof err.response.data ===
            "string"

            ? err.response.data

            : err.response.data.message ||
              "Unable to submit application."

        );

      } else {

        setApplicationError(
          "Unable to submit application. Please make sure the backend is running."
        );

      }

    } finally {

      setApplying(false);

    }

  };

  // ==========================================
  // OPEN CONTACT OWNER
  // ==========================================

  const handleContactOwner = () => {

    setContactError("");
    setContactSuccess("");
    setContactMessage("");

    setShowContact(true);

  };

  // ==========================================
  // SEND MESSAGE TO OWNER
  // ==========================================

  const handleSendMessage = async () => {

    setContactError("");
    setContactSuccess("");

    // ------------------------------------------
    // MESSAGE CHECK
    // ------------------------------------------

    if (!contactMessage.trim()) {

      setContactError(
        "Please write a message first."
      );

      return;

    }

    // ------------------------------------------
    // LOGIN CHECK
    // ------------------------------------------

    if (!loggedInUser) {

      setContactError(
        "Please log in before contacting the owner."
      );

      return;

    }

    try {

      // ----------------------------------------
      // TENANT CHECK
      // ----------------------------------------

      if (
        loggedInUser.role?.toUpperCase() !==
        "TENANT"
      ) {

        setContactError(
          "Only tenants can contact property owners."
        );

        return;

      }

      setSendingMessage(true);

      // ----------------------------------------
      // SEND MESSAGE
      // ----------------------------------------

      const response =
        await axios.post(
          "http://localhost:8080/messages",
          null,
          {
            params: {

              senderId:
                loggedInUser.id,

              propertyId:
                Number(id),

              message:
                contactMessage.trim()

            }
          }
        );

      console.log(
        "Message sent:",
        response.data
      );

      // ----------------------------------------
      // SUCCESS
      // ----------------------------------------

      setContactSuccess(
        "Message sent successfully to the owner!"
      );

      setContactMessage("");

      setTimeout(() => {

        setShowContact(false);

        setContactSuccess("");

      }, 1500);

    } catch (err) {

      console.error(
        "Message sending error:",
        err
      );

      if (
        err.response &&
        err.response.data
      ) {

        setContactError(

          typeof err.response.data ===
            "string"

            ? err.response.data

            : err.response.data.message ||
              "Unable to send message."

        );

      } else {

        setContactError(
          "Unable to send message. Please make sure the backend is running."
        );

      }

    } finally {

      setSendingMessage(false);

    }

  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (

      <div className="details-state">

        <div className="loading-icon">
          🏠
        </div>

        <h2>
          Loading property...
        </h2>

      </div>

    );

  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {

    return (

      <div className="details-state">

        <h2>
          {error}
        </h2>

        <p>
          Property ID: {id}
        </p>

        <Link to="/properties">
          ← Back to Properties
        </Link>

      </div>

    );

  }

  // ==========================================
  // PROPERTY NOT FOUND
  // ==========================================

  if (!property) {

    return (

      <div className="details-state">

        <h2>
          Property not found.
        </h2>

        <Link to="/properties">
          ← Back to Properties
        </Link>

      </div>

    );

  }

  // ==========================================
  // USER ROLE
  // ==========================================

  const isTenant =
    loggedInUser?.role?.toUpperCase() ===
    "TENANT";

  const isOwner =
    loggedInUser?.role?.toUpperCase() ===
    "OWNER";

  // ==========================================
  // PAGE
  // ==========================================

  return (

    <div className="details-page">

      {/* ========================================
          BACK BUTTON
      ======================================== */}

      <Link
        to="/properties"
        className="back-link"
      >
        ← Back to Properties
      </Link>


      <div className="details-container">

        {/* ======================================
            IMAGE
        ====================================== */}

        <div className="details-image">

          <div className="details-image-icon">
            🏠
          </div>

          <div className="details-available">

            {property.available
              ? "Available"
              : "Currently Rented"}

          </div>

        </div>


        {/* ======================================
            DETAILS
        ====================================== */}

        <div className="details-content">

          <p className="details-label">
            {property.propertyType}
          </p>

          <h1>
            {property.title}
          </h1>

          <p className="details-location">
            📍 {property.location}
          </p>


          {/* ====================================
              FEATURES
          ==================================== */}

          <div className="details-features">

            <div className="detail-feature">

              <span>
                🛏
              </span>

              <div>

                <strong>
                  {property.bedrooms}
                </strong>

                <small>
                  Bedrooms
                </small>

              </div>

            </div>


            <div className="detail-feature">

              <span>
                🏠
              </span>

              <div>

                <strong>
                  {property.propertyType}
                </strong>

                <small>
                  Property Type
                </small>

              </div>

            </div>


            <div className="detail-feature">

              <span>
                ✓
              </span>

              <div>

                <strong>
                  {property.available
                    ? "Available"
                    : "Rented"}
                </strong>

                <small>
                  Status
                </small>

              </div>

            </div>

          </div>


          {/* ====================================
              PRICE
          ==================================== */}

          <div className="price-section">

            <div>

              <small>
                Monthly Rent
              </small>

              <div className="rent-price">

                ₹
                {property.rent?.toLocaleString(
                  "en-IN"
                )}

                <span>
                  /month
                </span>

              </div>

            </div>


            <div className="deposit">

              <small>
                Security Deposit
              </small>

              <strong>

                ₹
                {property.deposit?.toLocaleString(
                  "en-IN"
                )}

              </strong>

            </div>

          </div>


          {/* ====================================
              OWNER
          ==================================== */}

          <div className="owner-card">

            <div className="owner-avatar">

              {property.owner?.name

                ? property.owner.name
                    .charAt(0)
                    .toUpperCase()

                : "?"}

            </div>


            <div>

              <small>
                Property Owner
              </small>

              <strong>
                {property.owner?.name ||
                  "Owner information unavailable"}
              </strong>

              {property.owner?.email && (

                <span>
                  {property.owner.email}
                </span>

              )}

              {property.owner?.phone && (

                <span>
                  📞 {property.owner.phone}
                </span>

              )}

            </div>

          </div>


          {/* ====================================
              TENANT APPLICATION FORM
          ==================================== */}

          {property.available &&
            isTenant && (

            <div className="application-form">

              <div className="application-form-heading">

                <p>
                  RENTAL APPLICATION
                </p>

                <h2>
                  Tell the owner about yourself
                </h2>

                <span>
                  Fill in a few details before
                  submitting your application.
                </span>

              </div>


              {/* =================================
                  NUMBER OF PEOPLE
              ================================= */}

              <div className="form-section">

                <label>
                  How many people will be staying?
                </label>

                <div className="people-counter">

                  <button
                    type="button"
                    onClick={decreasePeople}
                  >
                    −
                  </button>


                  <div>

                    <strong>
                      {peopleCount}
                    </strong>

                    <span>
                      {peopleCount === 1
                        ? "Person"
                        : "People"}
                    </span>

                  </div>


                  <button
                    type="button"
                    onClick={increasePeople}
                  >
                    +
                  </button>

                </div>

              </div>


              {/* =================================
                  NAME + PHONE
              ================================= */}

              <div className="form-row">

                <div className="application-field">

                  <label>
                    Applicant Name
                  </label>

                  <input
                    type="text"
                    value={applicantName}
                    onChange={(e) =>
                      setApplicantName(
                        e.target.value
                      )
                    }
                    placeholder="Enter your name"
                  />

                </div>


                <div className="application-field">

                  <label>
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) =>
                      setPhone(
                        e.target.value
                      )
                    }
                    placeholder="Enter your phone number"
                  />

                </div>

              </div>


              {/* =================================
                  OCCUPATION + MOVE DATE
              ================================= */}

              <div className="form-row">

                <div className="application-field">

                  <label>
                    Occupation
                  </label>

                  <input
                    type="text"
                    value={occupation}
                    onChange={(e) =>
                      setOccupation(
                        e.target.value
                      )
                    }
                    placeholder="Student, Engineer, etc."
                  />

                </div>


                <div className="application-field">

                  <label>
                    Preferred Move-in Date
                  </label>

                  <input
                    type="date"
                    value={moveInDate}
                    onChange={(e) =>
                      setMoveInDate(
                        e.target.value
                      )
                    }
                  />

                </div>

              </div>


              {/* =================================
                  MESSAGE
              ================================= */}

              <div className="application-field">

                <label>
                  Message to Owner
                </label>

                <textarea
                  value={applicationMessage}
                  onChange={(e) =>
                    setApplicationMessage(
                      e.target.value
                    )
                  }
                  placeholder="Tell the owner anything else they should know..."
                  rows="4"
                />

              </div>


              {/* =================================
                  SUCCESS
              ================================= */}

              {applicationSuccess && (

                <div className="application-success">

                  ✓ {applicationSuccess}

                </div>

              )}


              {/* =================================
                  ERROR
              ================================= */}

              {applicationError && (

                <div className="application-error">

                  {applicationError}

                </div>

              )}


              {/* =================================
                  APPLY BUTTON
              ================================= */}

              <button
                className="apply-button"
                disabled={applying}
                onClick={handleApply}
              >

                {applying
                  ? "Submitting..."
                  : "Submit Application"}

              </button>

            </div>

          )}


          {/* ====================================
              OWNER VIEW
          ==================================== */}

          {isOwner && (

            <div className="owner-view-message">

              <strong>
                Owner View
              </strong>

              <p>
                You are viewing this property
                as an owner.
              </p>

            </div>

          )}


          {/* ====================================
              UNAVAILABLE
          ==================================== */}

          {!property.available &&
            isTenant && (

            <div className="unavailable-message">

              This property is currently
              unavailable for rent.

            </div>

          )}


          {/* ====================================
              ACTION BUTTONS
          ==================================== */}

          {isTenant && property.available && (

            <div className="details-actions">

              <button
                className="contact-button"
                onClick={
                  handleContactOwner
                }
              >
                ✉ Contact Owner
              </button>

            </div>

          )}

        </div>

      </div>


      {/* ==========================================
          CONTACT OWNER MODAL
      ========================================== */}

      {showContact && (

        <div
          className="contact-overlay"
          onClick={() =>
            setShowContact(false)
          }
        >

          <div
            className="contact-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* CLOSE */}

            <button
              className="contact-close"
              onClick={() =>
                setShowContact(false)
              }
            >
              ×
            </button>


            <p className="contact-label">
              CONTACT OWNER
            </p>


            <h2>
              Contact{" "}
              {property.owner?.name ||
                "Owner"}
            </h2>


            <p className="contact-property">
              About: {property.title}
            </p>


            {/* OWNER DETAILS */}

            <div className="contact-owner-details">

              <div className="contact-owner-avatar">

                {property.owner?.name

                  ? property.owner.name
                      .charAt(0)
                      .toUpperCase()

                  : "?"}

              </div>


              <div>

                <strong>
                  {property.owner?.name ||
                    "Owner"}
                </strong>


                {property.owner?.email && (

                  <span>
                    ✉ {property.owner.email}
                  </span>

                )}


                {property.owner?.phone && (

                  <span>
                    📞 {property.owner.phone}
                  </span>

                )}

              </div>

            </div>


            {/* MESSAGE */}

            <label className="contact-message-label">
              Your Message
            </label>


            <textarea
              className="contact-message-input"
              value={contactMessage}
              onChange={(e) =>
                setContactMessage(
                  e.target.value
                )
              }
              placeholder="Hi, I am interested in this property. I would like to know more about it..."
              rows="6"
            />


            {/* ERROR */}

            {contactError && (

              <div className="contact-error">

                {contactError}

              </div>

            )}


            {/* SUCCESS */}

            {contactSuccess && (

              <div className="contact-success">

                ✓ {contactSuccess}

              </div>

            )}


            {/* BUTTONS */}

            <div className="contact-modal-actions">

              <button
                className="contact-cancel"
                onClick={() =>
                  setShowContact(false)
                }
                disabled={sendingMessage}
              >
                Cancel
              </button>


              <button
                className="contact-send"
                onClick={
                  handleSendMessage
                }
                disabled={sendingMessage}
              >

                {sendingMessage
                  ? "Sending..."
                  : "✉ Send Message"}

              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );
}

export default PropertyDetails;