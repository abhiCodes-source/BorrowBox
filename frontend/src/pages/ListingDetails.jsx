
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Package, User } from "lucide-react";
import api from "../services/api";

function ListingDetails() {
  const { id } = useParams();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requesting, setRequesting] = useState(false);
  const [requestMessage, setRequestMessage] = useState("");
  const [requestSuccess, setRequestSuccess] = useState(false);
  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/listings/${id}`);
        setListing(response.data);
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.detail ||
          err.response?.data?.message ||
          "Unable to load this listing."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [id]);

  if (loading) {
    return <div className="listing-details-state">Loading item...</div>;
  }

  if (error || !listing) {
    return (
      <div className="listing-details-state">
        <h2>Item not available</h2>
        <p>{error || "This listing could not be found."}</p>
        <Link to="/listings">Back to listings</Link>
      </div>
    );
  }

  const isSale = listing.listingType === "SALE";
    const isRental = listing.listingType === "RENT";
    const handleRequest = async () => {
    const endpoint = isSale
      ? `/requests/purchase/${id}`
      : isRental
        ? `/requests/rent/${id}`
        : `/requests/borrow/${id}`;

    try {
      setRequesting(true);
      setRequestMessage("");

      await api.post(endpoint);

      setRequestSuccess(true);
      setRequestMessage(
        isSale
          ? "Purchase request sent successfully!"
          : isRental
            ? "Rental request sent successfully!"
            : "Borrow request sent successfully!"
      );
    } catch (err) {
      setRequestSuccess(false);
      setRequestMessage(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Unable to send request. Please try again."
      );
    } finally {
      setRequesting(false);
    }
  };

  return (
    <main className="listing-details-page">
      <Link to="/listings" className="listing-details-back">
        <ArrowLeft size={18} />
        Back to listings
      </Link>

      <div className="listing-details-layout">
        <div className="listing-details-image">
          <img
            src={
              listing.imageUrl ||
              "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000&q=85"
            }
            alt={listing.title}
          />
        </div>

        <section className="listing-details-info">
          <span className="listing-details-category">
            {listing.category}
          </span>

          <h1>{listing.title}</h1>

          <span className="listing-details-type">
            {isSale ? "For Sale" : isRental ? "For Rent" : "Free Borrow"}
          </span>

          <div className="listing-details-price">
            {isSale || isRental
              ? `₹${Number(listing.price || 0).toLocaleString("en-IN")}`
              : "Free"}
          </div>

          <h3>About this item</h3>
          <p className="listing-details-description">
            {listing.description}
          </p>

          <div className="listing-details-owner">
            <User size={20} />
            <div>
              <span>Listed by</span>
              <strong>{listing.ownerName || "Community member"}</strong>
            </div>
          </div>

          <button
            type="button"
            className="listing-details-request"
            onClick={handleRequest}
            disabled={requesting}
          >
            {requesting
              ? "Sending request..."
              : isSale
                ? "Request to Purchase"
                : isRental
                  ? "Request to Rent"
                  : "Request to Borrow"}

            {!requesting && <ArrowUpRight size={18} />}
          </button>

          {requestMessage && (
            <p
              className={
                requestSuccess
                  ? "request-message success"
                  : "request-message error"
              }
            >
              {requestMessage}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

export default ListingDetails;
