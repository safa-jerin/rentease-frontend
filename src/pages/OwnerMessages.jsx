import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./OwnerMessages.css";

function OwnerMessages() {

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [filter, setFilter] = useState("ALL");


  // ==========================================
  // LOAD OWNER MESSAGES
  // ==========================================

  useEffect(() => {

    loadMessages();

  }, []);


  const loadMessages = async () => {

    try {

      setLoading(true);

      setError("");


      // ========================================
      // GET LOGGED-IN USER
      // ========================================

      const savedUser =
        localStorage.getItem("user");


      if (!savedUser) {

        setError(
          "Please log in to view your messages."
        );

        setLoading(false);

        return;
      }


      const loggedInUser =
        JSON.parse(savedUser);


      console.log(
        "Logged-in owner:",
        loggedInUser
      );


      // ========================================
      // CHECK OWNER
      // ========================================

      if (
        loggedInUser.role?.toUpperCase() !==
        "OWNER"
      ) {

        setError(
          "Only property owners can view messages."
        );

        setLoading(false);

        return;
      }


      // ========================================
      // GET OWNER MESSAGES
      // ========================================

      const response =
        await axios.get(
          `http://localhost:8080/messages/owner/${loggedInUser.id}`
        );


      console.log(
        "Owner messages:",
        response.data
      );


      setMessages(
        response.data
      );

    }

    catch (err) {

      console.error(
        "Error loading owner messages:",
        err
      );


      if (
        err.response &&
        err.response.data
      ) {

        setError(

          typeof err.response.data ===
          "string"

            ? err.response.data

            : err.response.data.message ||
              "Unable to load messages."

        );

      }

      else {

        setError(
          "Unable to load messages. Make sure Spring Boot is running."
        );

      }

    }

    finally {

      setLoading(false);

    }

  };


  // ==========================================
  // FILTER MESSAGES
  // ==========================================

  const filteredMessages =
    messages.filter((message) => {

      if (filter === "ALL") {
        return true;
      }

      return (
        message.type?.toUpperCase() ===
        filter
      );

    });


  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (date) => {

    if (!date) {
      return "Date unavailable";
    }


    try {

      return new Date(date).toLocaleString(
        "en-IN",
        {
          dateStyle: "medium",
          timeStyle: "short"
        }
      );

    }

    catch {

      return date;

    }

  };


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (

      <div className="owner-messages-state">

        <div className="owner-messages-state-icon">
          📩
        </div>

        <h2>
          Loading your messages...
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

      <div className="owner-messages-state">

        <div className="owner-messages-error">

          <div className="owner-messages-state-icon">
            ⚠️
          </div>

          <h2>
            {error}
          </h2>


          <Link
            to="/properties"
            className="owner-messages-retry"
          >
            Back to Properties
          </Link>

        </div>

      </div>

    );

  }


  // ==========================================
  // COUNTS
  // ==========================================

  const totalMessages =
    messages.length;


  const personalMessages =
    messages.filter(
      (message) =>
        message.type?.toUpperCase() ===
        "PERSONAL"
    ).length;


  const unreadMessages =
    messages.filter(
      (message) =>
        message.readStatus === false
    ).length;


  // ==========================================
  // PAGE
  // ==========================================

  return (

    <div className="owner-messages-page">


      {/* ========================================
          HEADER
      ======================================== */}

      <div className="owner-messages-header">

        <div>

          <p className="owner-messages-eyebrow">
            OWNER DASHBOARD
          </p>


          <h1>
            Messages
          </h1>


          <p className="owner-messages-subtitle">
            Messages from tenants about your properties.
          </p>

        </div>


        <Link
          to="/properties"
          className="owner-back-button"
        >
          ← My Properties
        </Link>

      </div>


      {/* ========================================
          SUMMARY
      ======================================== */}

      <div className="owner-message-summary">


        <div className="message-summary-card">

          <div className="message-summary-icon">
            📩
          </div>

          <div>

            <strong>
              {totalMessages}
            </strong>

            <span>
              Total Messages
            </span>

          </div>

        </div>


        <div className="message-summary-card">

          <div className="message-summary-icon">
            💬
          </div>

          <div>

            <strong>
              {personalMessages}
            </strong>

            <span>
              Personal Messages
            </span>

          </div>

        </div>


        <div className="message-summary-card">

          <div className="message-summary-icon">
            🔔
          </div>

          <div>

            <strong>
              {unreadMessages}
            </strong>

            <span>
              Unread Messages
            </span>

          </div>

        </div>

      </div>


      {/* ========================================
          FILTER TABS
      ======================================== */}

      <div className="message-tabs">

        <button
          className={
            filter === "ALL"
              ? "message-tab active"
              : "message-tab"
          }

          onClick={() =>
            setFilter("ALL")
          }
        >
          All
        </button>


        <button
          className={
            filter === "PERSONAL"
              ? "message-tab active"
              : "message-tab"
          }

          onClick={() =>
            setFilter("PERSONAL")
          }
        >
          Personal
        </button>

      </div>


      {/* ========================================
          EMPTY
      ======================================== */}

      {filteredMessages.length === 0 ? (

        <div className="owner-messages-empty">

          <div className="owner-messages-empty-icon">
            📭
          </div>


          <h2>
            No messages yet
          </h2>


          <p>
            When tenants contact you about
            your properties, their messages
            will appear here.
          </p>

        </div>

      ) : (


        /* ======================================
           MESSAGE LIST
        ====================================== */

        <div className="owner-message-list">

          {filteredMessages.map(
            (message) => {

              const sender =
                message.sender;

              const property =
                message.property;


              return (

                <div
                  key={message.id}
                  className={
                    message.readStatus
                      ? "owner-message-card"
                      : "owner-message-card unread"
                  }
                >


                  {/* ==================================
                      TOP
                  ================================== */}

                  <div className="message-card-top">


                    <div className="message-sender">

                      <div className="sender-avatar">

                        {sender?.name

                          ? sender.name
                              .charAt(0)
                              .toUpperCase()

                          : "?"}

                      </div>


                      <div className="sender-info">

                        <strong>

                          {sender?.name ||
                            "Unknown Tenant"}

                        </strong>


                        <span>

                          {sender?.email ||
                            "No email available"}

                        </span>

                      </div>

                    </div>


                    <span
                      className={
                        message.type?.toUpperCase() ===
                        "APPLICATION"
                          ? "message-type application"
                          : "message-type personal"
                      }
                    >

                      {message.type ||
                        "PERSONAL"}

                    </span>

                  </div>


                  {/* ==================================
                      PROPERTY
                  ================================== */}

                  <div className="message-property">


                    <div className="message-property-icon">
                      🏠
                    </div>


                    <div className="message-property-info">

                      <span>
                        PROPERTY
                      </span>


                      <strong>

                        {property?.title ||
                          "Property"}

                      </strong>


                      {property?.location && (

                        <small>
                          📍 {property.location}
                        </small>

                      )}

                    </div>

                  </div>


                  {/* ==================================
                      MESSAGE
                  ================================== */}

                  <div className="message-body">

                    <span className="message-body-label">
                      MESSAGE
                    </span>


                    <p>
                      {message.message ||
                        "No message content."}
                    </p>

                  </div>


                  {/* ==================================
                      BOTTOM
                  ================================== */}

                  <div className="message-card-bottom">


                    <span className="message-date">

                      🕐{" "}

                      {formatDate(
                        message.sentAt
                      )}

                    </span>


                    {!message.readStatus && (

                      <span className="unread-label">
                        NEW MESSAGE
                      </span>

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

export default OwnerMessages;