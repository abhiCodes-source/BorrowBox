import { useEffect, useState } from "react";
import api from "../services/api";

function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyListings = async () => {
      try {
        const response = await api.get("/listings/my");
        setListings(response.data);
      } catch (err) {
        setError("Unable to load your listings.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyListings();
  }, []);

  return (
    <div className="listings-page">
      <div className="listings-header">
        <h1>My Listings</h1>
        <p>Manage and view the items you have published.</p>
      </div>

      {loading && <p>Loading your listings...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && listings.length === 0 && (
        <p>You haven't published any items yet.</p>
      )}

      <div className="listing-grid">
        {listings.map((item) => (
          <div className="listing-card" key={item.id}>
            <div className="listing-type">
              {item.listingType.replace("_", " ")}
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p><strong>Category:</strong> {item.category}</p>
            <h3>
              {item.listingType === "FREE_LOAN"
                ? "Free"
                : `₹${item.price}`}
            </h3>
            <p>
              <strong>Availability:</strong>{" "}
              {item.available ? "Available" : "Unavailable"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyListings;