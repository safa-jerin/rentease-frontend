import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";
import "./Properties.css";

function Properties() {

  const [properties, setProperties] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [user, setUser] = useState(null);

  const [favoriteIds, setFavoriteIds] = useState([]);

  const [favoriteLoading, setFavoriteLoading] = useState(null);


  // ==========================================
  // LOAD USER + PROPERTIES + FAVORITES
  // ==========================================

  useEffect(() => {

    const savedUser =
      localStorage.getItem("user");


    if (!savedUser) {

      setError(
        "Please log in to view properties."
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
      // OWNER
      // ========================================

      if (role === "OWNER") {

        loadOwnerProperties(
          loggedInUser.id
        );

      }


      // ========================================
      // TENANT
      // ========================================

      else if (role === "TENANT") {

        loadTenantProperties(
          loggedInUser.id
        );

        loadTenantFavorites(
          loggedInUser.id
        );

      }


      // ========================================
      // UNKNOWN ROLE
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
  // LOAD OWNER PROPERTIES
  // ==========================================

  const loadOwnerProperties = async (
    ownerId
  ) => {

    try {

      const response =
        await api.get(
          `/properties/owner/${ownerId}`
        );


      console.log(
        "Owner properties:",
        response.data
      );


      setProperties(
        response.data
      );


    } catch (error) {

      console.error(
        "Error loading owner properties:",
        error
      );


      setError(
        "Unable to load your properties."
      );

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // LOAD TENANT PROPERTIES
  // ==========================================

  const loadTenantProperties = async (
    tenantId
  ) => {

    try {

      const response =
        await api.get(
          "/properties"
        );


      console.log(
        "All properties:",
        response.data
      );


      // Only available properties for tenants

      const availableProperties =
        response.data.filter(
          (property) =>
            property.available === true
        );


      setProperties(
        availableProperties
      );


    } catch (error) {

      console.error(
        "Error loading properties:",
        error
      );


      setError(
        "Unable to load properties."
      );

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // LOAD TENANT FAVORITES
  // ==========================================

  const loadTenantFavorites = async (
    tenantId
  ) => {

    try {

      const response =
        await api.get(
          `/favorites/tenant/${tenantId}`
        );


      console.log(
        "Tenant favorites:",
        response.data
      );


      const ids =
        response.data
          .map(
            (favorite) =>
              favorite.property?.id
          )
          .filter(
            (id) =>
              id !== undefined &&
              id !== null
          );


      setFavoriteIds(ids);

    } catch (error) {

      console.error(
        "Error loading favorites:",
        error
      );

      // We don't stop the properties page
      // if favorites fail to load.

    }

  };


  // ==========================================
  // ADD / REMOVE FAVORITE
  // ==========================================

  const toggleFavorite = async (
    propertyId
  ) => {

    if (!user) {

      alert(
        "Please log in first."
      );

      return;
    }


    if (
      user.role?.toUpperCase() !==
      "TENANT"
    ) {

      alert(
        "Only tenants can save properties."
      );

      return;
    }


    const tenantId =
      user.id;


    setFavoriteLoading(
      propertyId
    );


    const isFavorite =
      favoriteIds.includes(
        propertyId
      );


    try {

      // ======================================
      // REMOVE FAVORITE
      // ======================================

      if (isFavorite) {

        await api.delete(
          "/favorites",
          {
            params: {
              tenantId: tenantId,
              propertyId: propertyId
            }
          }
        );


        setFavoriteIds(
          (previous) =>
            previous.filter(
              (id) =>
                id !== propertyId
            )
        );


        console.log(
          "Removed from favorites:",
          propertyId
        );

      }


      // ======================================
      // ADD FAVORITE
      // ======================================

      else {

        await api.post(
          "/favorites",
          null,
          {
            params: {
              tenantId: tenantId,
              propertyId: propertyId
            }
          }
        );


        setFavoriteIds(
          (previous) => [
            ...previous,
            propertyId
          ]
        );


        console.log(
          "Added to favorites:",
          propertyId
        );

      }

    } catch (error) {

      console.error(
        "Favorite error:",
        error
      );


      if (
        error.response?.data
      ) {

        if (
          typeof error.response.data ===
          "string"
        ) {

          alert(
            error.response.data
          );

        } else if (
          error.response.data.message
        ) {

          alert(
            error.response.data.message
          );

        } else {

          alert(
            "Unable to update favorite."
          );

        }

      } else {

        alert(
          "Unable to update favorite."
        );

      }

    } finally {

      setFavoriteLoading(
        null
      );

    }

  };


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (

      <div className="properties-page">

        <div className="loading">

          Loading properties...

        </div>

      </div>

    );

  }


  // ==========================================
  // ERROR
  // ==========================================

  if (error) {

    return (

      <div className="properties-page">

        <div className="error">

          <h2>
            {error}
          </h2>


          {!user && (

            <Link
              to="/login"
              className="login-properties-button"
            >
              Go to Login
            </Link>

          )}

        </div>

      </div>

    );

  }


  // ==========================================
  // ROLE
  // ==========================================

  const isOwner =
    user?.role?.toUpperCase() ===
    "OWNER";


  const isTenant =
    user?.role?.toUpperCase() ===
    "TENANT";


  // ==========================================
  // PAGE
  // ==========================================

  return (

    <div className="properties-page">


      {/* ========================================
          HEADER
      ======================================== */}

      <div className="properties-header">

        <div>

          <p className="page-label">

            {isOwner
              ? "MY PROPERTIES"
              : "EXPLORE RENTALS"}

          </p>


          <h1>

            {isOwner ? (

              <>
                Manage your{" "}
                <span>
                  properties.
                </span>
              </>

            ) : (

              <>
                Find your next{" "}
                <span>
                  home.
                </span>
              </>

            )}

          </h1>


          <p>

            {isOwner
              ? "View the properties you have listed on RentEase."
              : "Browse properties available for rent."}

          </p>

        </div>


        {/* PROPERTY COUNT */}

        <div className="property-count">

          {properties.length}{" "}

          {properties.length === 1
            ? "Property"
            : "Properties"}

        </div>

      </div>


      {/* ========================================
          TENANT QUICK LINKS
      ======================================== */}

      {isTenant && (

        <div
          style={{
            display: "flex",
            gap: "12px",
            marginBottom: "25px"
          }}
        >

          <Link
            to="/favorites"
            style={{
              textDecoration: "none",
              padding: "10px 16px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              color: "#333",
              background: "white",
              fontWeight: "600"
            }}
          >
            ❤️ My Favorites
          </Link>


          <Link
            to="/applications"
            style={{
              textDecoration: "none",
              padding: "10px 16px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              color: "#333",
              background: "white",
              fontWeight: "600"
            }}
          >
            📋 My Applications
          </Link>

        </div>

      )}


      {/* ========================================
          EMPTY
      ======================================== */}

      {properties.length === 0 && (

        <div className="empty">

          <div
            style={{
              fontSize: "45px",
              marginBottom: "15px"
            }}
          >
            🏠
          </div>


          <h2>

            {isOwner
              ? "You haven't added any properties yet"
              : "No properties found"}

          </h2>


          <p>

            {isOwner
              ? "Your properties will appear here after you add them."
              : "There are currently no available properties for rent."}

          </p>

        </div>

      )}


      {/* ========================================
          PROPERTY GRID
      ======================================== */}

      {properties.length > 0 && (

        <div className="property-grid">

          {properties.map(
            (property) => {

              const isFavorite =
                favoriteIds.includes(
                  property.id
                );


              return (

                <div
                  key={property.id}
                  style={{
                    position: "relative"
                  }}
                >

                  {/* FAVORITE BUTTON */}

                  {isTenant && (

                    <button
                      onClick={() =>
                        toggleFavorite(
                          property.id
                        )
                      }
                      disabled={
                        favoriteLoading ===
                        property.id
                      }
                      title={
                        isFavorite
                          ? "Remove from favorites"
                          : "Add to favorites"
                      }
                      style={{
                        position: "absolute",
                        top: "15px",
                        right: "15px",
                        zIndex: 10,
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        border: "none",
                        background: "white",
                        boxShadow:
                          "0 3px 12px rgba(0,0,0,0.15)",
                        cursor:
                          favoriteLoading ===
                          property.id
                            ? "wait"
                            : "pointer",
                        fontSize: "21px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >

                      {favoriteLoading ===
                      property.id
                        ? "..."
                        : isFavorite
                        ? "♥"
                        : "♡"}

                    </button>

                  )}


                  <PropertyCard
                    property={property}
                  />

                </div>

              );

            }
          )}

        </div>

      )}

    </div>

  );
}

export default Properties;