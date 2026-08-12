import { Link } from "react-router-dom";
import "./PropertyCard.css";

const propertyImages = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",

  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",

  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=80",

  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=80",

  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80",

  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80"
];


function PropertyCard({ property }) {

  const imageIndex =
    ((property.id || 1) - 1) %
    propertyImages.length;

  const image =
    propertyImages[imageIndex];


  return (

    <div className="property-card">


      {/* =====================================
          PROPERTY IMAGE
      ===================================== */}

      <div className="property-card-image">

        <img
          src={image}
          alt={property.title || "Property"}
        />


        {/* AVAILABLE BADGE */}

        <div className="property-status">

          {property.available
            ? "Available"
            : "Rented"}

        </div>

      </div>


      {/* =====================================
          PROPERTY CONTENT
      ===================================== */}

      <div className="property-card-content">


        <p className="property-card-type">

          {property.propertyType ||
            "PROPERTY"}

        </p>


        <h2>

          {property.title ||
            "Property"}

        </h2>


        <p className="property-card-location">

          📍 {property.location ||
            "Location unavailable"}

        </p>


        {/* ===================================
            PROPERTY FEATURES
        =================================== */}

        <div className="property-card-features">

          <span>

            🛏{" "}
            {property.bedrooms || 0}

            {" "}
            {property.bedrooms === 1
              ? "Bedroom"
              : "Bedrooms"}

          </span>


          <span>

            🏠{" "}
            {property.propertyType ||
              "Property"}

          </span>

        </div>


        {/* ===================================
            BOTTOM
        =================================== */}

        <div className="property-card-bottom">


          <div className="property-price">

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
            className="view-property-button"
          >
            View Property →
          </Link>


        </div>

      </div>

    </div>

  );
}


export default PropertyCard;