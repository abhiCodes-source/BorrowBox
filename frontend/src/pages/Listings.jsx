import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import api from "../services/api";

function Listings() {
  const [listings, setListings] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestMessages, setRequestMessages] = useState({});
  const [requestingId, setRequestingId] = useState(null);

  const fetchListings = async (search = "") => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get(
        search
          ? `/listings/search?keyword=${encodeURIComponent(search)}`
          : "/listings"
      );

      setListings(response.data);
    } catch (err) {
      setError("Unable to load listings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchListings(keyword.trim());
  };

  const handleRequest = async (item) => {
    const isSale = item.listingType === "SALE";

    setRequestingId(item.id);
    setRequestMessages((previous) => ({
      ...previous,
      [item.id]: "",
    }));

    try {
      const endpoint = isSale
        ? `/requests/purchase/${item.id}`
        : `/requests/borrow/${item.id}`;

      await api.post(endpoint);

      setRequestMessages((previous) => ({
        ...previous,
        [item.id]: isSale
          ? "Purchase request sent successfully!"
          : "Borrow request sent successfully!",
      }));
    } catch (err) {
      setRequestMessages((previous) => ({
        ...previous,
        [item.id]:
          err.response?.data?.detail ||
          err.response?.data?.message ||
          "Unable to send request. Please try again.",
      }));
    } finally {
      setRequestingId(null);
    }
  };

  return (
    <div className="listings-page">
      <div className="listings-header">
        <h1>Explore Items</h1>
        <p>Find something useful in your community.</p>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search laptops, books, electronics..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button type="submit">
            <Search size={20} />
            Search
          </button>
        </form>
      </div>

      {loading && <p>Loading listings...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && listings.length === 0 && (
        <p className="empty-message">No items found.</p>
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
            <p><strong>Owner:</strong> {item.ownerName}</p>

            <h3>
              {item.listingType === "FREE_LOAN"
                ? "Free"
                : `₹${item.price}`}
            </h3>

            <button
              className="request-button"
              onClick={() => handleRequest(item)}
              disabled={requestingId === item.id}
            >
              {requestingId === item.id
                ? "Sending..."
                : item.listingType === "SALE"
                  ? "Request Purchase"
                  : "Request to Borrow"}
            </button>

            {requestMessages[item.id] && (
              <p className="request-message">
                {requestMessages[item.id]}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Listings;