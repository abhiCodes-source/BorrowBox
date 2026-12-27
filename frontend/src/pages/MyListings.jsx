
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Plus,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  RefreshCw,
  Inbox,
} from "lucide-react";
import api from "../services/api";

const defaultImage =
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=85";

const getImage = (category = "") => {
  const value = category.toLowerCase();

  if (value.includes("book"))
    return "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=85";

  if (value.includes("home"))
    return "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=85";

  if (value.includes("sport"))
    return "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=85";

  return defaultImage;
};

function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await api.delete(`/listings/${id}`);

      setListings((previousListings) =>
        previousListings.filter((item) => item.id !== id)
      );
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete listing.");
    } finally {
      setDeletingId(null);
    }
  };

  const fetchMyListings = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/listings/my");
      setListings(response.data);
    } catch (err) {
      setError("Unable to load your listings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyListings();
  }, []);

  const availableCount = listings.filter(
    (item) => item.available
  ).length;

  const unavailableCount = listings.length - availableCount;

  return (
    <main className="seller-dashboard">

      {/* DASHBOARD HEADER */}
      <section className="seller-hero">
        <div>
          <span className="seller-eyebrow">YOUR MARKETPLACE SPACE</span>
          <h1>My Listings<span>.</span></h1>
          <p>
            Everything you share with your community,
            all in one place.
          </p>
        </div>

        <Link to="/create-listing" className="seller-add-button">
          <Plus size={18} />
          Add new item
        </Link>
      </section>

      {/* STATISTICS */}
      <section className="seller-stats">

        <div className="seller-stat-card">
          <div className="seller-stat-icon">
            <Package size={22} />
          </div>
          <div>
            <span>Total listings</span>
            <strong>{listings.length}</strong>
          </div>
        </div>

        <div className="seller-stat-card">
          <div className="seller-stat-icon available-icon">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span>Available items</span>
            <strong>{availableCount}</strong>
          </div>
        </div>

        <div className="seller-stat-card">
          <div className="seller-stat-icon unavailable-icon">
            <Clock3 size={22} />
          </div>
          <div>
            <span>Unavailable items</span>
            <strong>{unavailableCount}</strong>
          </div>
        </div>

      </section>

      {/* LISTINGS */}
      <section className="seller-listings-section">

        <div className="seller-listings-heading">
          <div>
            <h2>Your items</h2>
            <p>Manage and keep track of your published listings.</p>
          </div>

          <button
            className="seller-refresh"
            onClick={fetchMyListings}
            disabled={loading}
            type="button"
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        {loading && (
          <div className="seller-state">
            <RefreshCw size={30} />
            <p>Loading your items...</p>
          </div>
        )}

        {!loading && error && (
          <div className="seller-state">
            <Package size={35} />
            <p>{error}</p>
            <button onClick={fetchMyListings}>Try again</button>
          </div>
        )}

        {!loading && !error && listings.length === 0 && (
          <div className="seller-empty">
            <div className="seller-empty-icon">
              <Inbox size={35} />
            </div>
            <h3>Your marketplace journey starts here.</h3>
            <p>You haven't published any items yet.</p>
            <Link to="/create-listing">
              Publish your first item <ArrowUpRight size={17} />
            </Link>
          </div>
        )}

        {!loading && !error && listings.length > 0 && (
          <div className="seller-product-grid">
            {listings.map((item) => {
              const isAvailable = item.available;
              const isSale = item.listingType === "SALE";
              const isRental = item.listingType === "RENT";

              return (
                <article className="seller-product-card" key={item.id}>

                  <div className="seller-product-image">
                    <img
                      src={item.imageUrl || getImage(item.category)}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = defaultImage;
                      }}
                    />

                    <span className={`seller-availability ${isAvailable ? "available" : "unavailable"}`}>
                      {isAvailable ? "AVAILABLE" : "UNAVAILABLE"}
                    </span>
                  </div>

                  <div className="seller-product-details">
                    <span className="seller-category">
                      {item.category}
                    </span>

                    <h3>{item.title}</h3>

                    <p className="seller-description">
                      {item.description}
                    </p>

                    <div className="seller-product-meta">
                      <span className={`seller-type ${isSale ? "sale" : isRental ? "rent" : "borrow"}`}>
                        {isSale ? "FOR SALE" : isRental ? "FOR RENT" : "FREE LOAN"}
                      </span>

                      <strong>
                        {isSale || isRental
                          ? `₹${Number(item.price || 0).toLocaleString("en-IN")}`
                          : "Free"}
                      </strong>
                    </div>
                    <button
                      type="button"
                      className="seller-delete-button"
                      onClick={() => handleDelete(item.id, item.title)}
                      disabled={deletingId === item.id}
                    >                    
                      {deletingId === item.id ? "Deleting..." : "Delete listing"}
                    </button>
                  </div>

                </article>
              );
            })}
          </div>
        )}

      </section>
    </main>
  );
}

export default MyListings;
