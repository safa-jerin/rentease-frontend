import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./Favorites.css";

function Favorites() {

  const [favorites, setFavorites] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [user, setUser] = useState(null);

  const [removingId, setRemovingId] = useState(null);


  // ==========================================
  // LOAD FAVORITES
  // ==========================================

  useEffect(() => {

    const savedUser =
      localStorage.getItem("user");


    if (!savedUser) {

      setError(
        "Please log in to view your favorites."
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


      if (role !== "TENANT") {

        setError(
          "Only tenants can view favorites."
        );

        setLoading(false);

        return;
      }


      loadFavorites(
        loggedInUser.id
      );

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
  // GET TENANT FAVORITES
  // ==========================================

  const loadFavorites = async (
    tenantId
  ) => {

    try {

      setLoading(true);

      setError("");


      const response =
        await api.get(
          `/favorites/tenant/${tenantId}`
        );


      console.log(
        "Favorites received:",
        response.data
      );


      setFavorites(
        response.data
      );

    } catch (error) {

      console.error(
        "Error loading favorites:",
        error
      );


      setError(
        "Unable to load your favorites."
      );

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // REMOVE FAVORITE
  // ==========================================

  const removeFavorite = async (
    propertyId
  ) => {

    if (!user) {
      return;
    }


    try {

      setRemovingId(
        propertyId
      );


      await api.delete(
        "/favorites",
        {
          params: {
            tenantId: user.id,
            propertyId: propertyId
          }
        }
      );


      // Remove from screen immediately

      setFavorites(
        (previous) =>
          previous.filter(
            (favorite) =>
              favorite.property?.id !==
              propertyId
          )
      );


      console.log(
        "Favorite removed:",
        propertyId
      );

    } catch (error) {

      console.error(
        "Error removing favorite:",
        error
      );


      alert(
        "Unable to remove favorite."
      );

    } finally {

      setRemovingId(
        null
      );

    }

  };


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (

      <div className="favorites-page">

        <div className="favorites-loading">

          <div className="favorites-loading-icon">
            ❤️
          </div>

          <h2>
            Loading your favorites...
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

      <div className="favorites-page">

        <div className="favorites-error">

          <h2>
            {error}
          </h2>


          <Link
            to="/properties"
            className="favorites-button"
          >
            Browse Properties
          </Link>

        </div>

      </div>

    );

  }


  // ==========================================
  // PAGE
  // ==========================================

  return (

    <div className="favorites-page">


      {/* ========================================
          HEADER
      ======================================== */}

      <div className="favorites-header">

        <div>

          <p className="favorites-label">
            SAVED PROPERTIES
          </p>

          <h1>
            My <span>Favorites.</span>
          </h1>

          <p>
            Properties you've saved for later.
          </p>

        </div>


        <Link
          to="/properties"
          className="favorites-button"
        >
          Browse Properties
        </Link>

      </div>


      {/* ========================================
          SUMMARY
      ======================================== */}

      <div className="favorites-summary">

        <div className="favorites-summary-icon">
          ❤️
        </div>

        <div>

          <strong>
            {favorites.length}
          </strong>

          <span>
            {favorites.length === 1
              ? "Saved Property"
              : "Saved Properties"}
          </span>

        </div>

      </div>


      {/* ========================================
          EMPTY
      ======================================== */}

      {favorites.length === 0 ? (

        <div className="favorites-empty">

          <div className="favorites-empty-icon">
            ♡
          </div>

          <h2>
            No favorites yet
          </h2>

          <p>
            Save properties you love and
            they'll appear here.
          </p>


          <Link
            to="/properties"
            className="favorites-button"
          >
            Explore Properties
          </Link>

        </div>

      ) : (


        /* ========================================
           FAVORITES LIST
        ======================================== */

        <div className="favorites-grid">

          {favorites.map(
            (favorite) => {

              const property =
                favorite.property;


              if (!property) {
                return null;
              }


              const isRemoving =
                removingId ===
                property.id;


              return (

                <div
                  className="favorite-card"
                  key={favorite.id}
                >


                  {/* IMAGE */}

                  <div className="favorite-image">

                    <div className="favorite-house">
                      🏠
                    </div>


                    {/* REMOVE HEART */}

                    <button
                      className="favorite-heart"
                      onClick={() =>
                        removeFavorite(
                          property.id
                        )
                      }
                      disabled={isRemoving}
                      title="Remove from favorites"
                    >

                      {isRemoving
                        ? "..."
                        : "♥"}

                    </button>

                  </div>


                  {/* PROPERTY CONTENT */}

                  <div className="favorite-content">


                    <div className="favorite-title-row">

                      <h2>
                        {property.title}
                      </h2>

                      <span className="favorite-available">

                        {property.available
                          ? "Available"
                          : "Unavailable"}

                      </span>

                    </div>


                    <p className="favorite-location">
                      📍 {property.location}
                    </p>


                    <div className="favorite-details">

                      <span>
                        🛏 {property.bedrooms} Beds
                      </span>

                      <span>
                        🏠 {property.propertyType}
                      </span>

                    </div>


                    <div className="favorite-bottom">


                      <div className="favorite-rent">

                        <strong>
                          ₹
                          {property.rent?.toLocaleString(
                            "en-IN"
                          )}
                        </strong>

                        <span>
                          /month
                        </span>

                      </div>


                      <Link
                        to={`/properties/${property.id}`}
                        className="favorite-view-button"
                      >
                        View Details
                      </Link>


                    </div>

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

export default Favorites;