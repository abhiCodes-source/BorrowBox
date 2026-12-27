
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  ArrowUpRight,
  SlidersHorizontal,
  PackageSearch,
  RefreshCw,
  X,
  Leaf,
  ShoppingBag,
} from "lucide-react";
import api from "../services/api";

const categoryImages = {
  electronics: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=85",
  books: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=85",
  home: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=85",
  sports: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=85",
  photography: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=85",
  tools: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=85",
};

const defaultImage =
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=85";

function getImage(category = "") {
  const key = category.toLowerCase();

  const match = Object.keys(categoryImages).find((categoryKey) =>
    key.includes(categoryKey)
  );

  return match ? categoryImages[match] : defaultImage;
}

function Listings() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [listings, setListings] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [activeType, setActiveType] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("newest");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestMessages, setRequestMessages] = useState({});
  const [requestingId, setRequestingId] = useState(null);

  const fetchListings = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/listings");
      setListings(response.data);
    } catch (err) {
      setError("We couldn't load the marketplace. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        listings
          .map((item) => item.category)
          .filter(Boolean)
      ),
    ];

    return ["All", ...uniqueCategories];
  }, [listings]);

  const filteredListings = useMemo(() => {
    let result = listings.filter((item) => {
      const searchText = `${item.title || ""} ${item.description || ""} ${item.category || ""}`.toLowerCase();

      const matchesSearch = searchText.includes(keyword.toLowerCase().trim());

      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      const matchesType =
        activeType === "ALL" ||
        item.listingType === activeType;

      return matchesSearch && matchesCategory && matchesType;
    });

    if (sortOrder === "price-low") {
      result = [...result].sort(
        (a, b) => Number(a.price || 0) - Number(b.price || 0)
      );
    }

    if (sortOrder === "price-high") {
      result = [...result].sort(
        (a, b) => Number(b.price || 0) - Number(a.price || 0)
      );
    }

    return result;
  }, [listings, keyword, activeCategory, activeType, sortOrder]);

  const handleRequest = async (item) => {
    const isSale = item.listingType === "SALE";
    const isRental = item.listingType === "RENT";

    setRequestingId(item.id);

    setRequestMessages((previous) => ({
      ...previous,
      [item.id]: { text: "", success: false },
    }));

    try {
      const endpoint = isSale
        ? `/requests/purchase/${item.id}`
        : isRental
          ? `/requests/rent/${item.id}`
          : `/requests/borrow/${item.id}`;

      await api.post(endpoint);

      setRequestMessages((previous) => ({
        ...previous,
        [item.id]: {
          text: isSale
            ? "Purchase request sent successfully!"
            : isRental
              ? "Rental request sent successfully!"
              : "Borrow request sent successfully!",
          success: true,
        },
      }));
    } catch (err) {
      setRequestMessages((previous) => ({
        ...previous,
        [item.id]: {
          text:
            err.response?.data?.detail ||
            err.response?.data?.message ||
            "Unable to send request. Please try again.",
          success: false,
        },
      }));
    } finally {
      setRequestingId(null);
    }
  };

  const clearFilters = () => {
    setKeyword("");
    setActiveCategory("All");
    setActiveType("ALL");
    setSortOrder("newest");
    setSearchParams({});
  };

  return (
    <main className="marketplace">

      {/* MARKETPLACE HERO */}
      <section className="market-hero">
        <div className="market-hero-content">
          <span className="market-eyebrow">
            <Leaf size={15} /> THE SMARTER MARKETPLACE
          </span>

          <h1>
            Find what you need.
            <br />
            <span>Share what you have.</span>
          </h1>

          <p>
            Discover useful items from your community.
            Borrow for free, rent for a while or buy something you love.
          </p>

          <div className="market-hero-stats">
            <span><strong>{listings.length}</strong> available listings</span>
            <span><strong>3</strong> ways to access items</span>
          </div>
        </div>

        <div className="market-hero-decoration">
          <ShoppingBag size={105} strokeWidth={1} />
          <span>Discover more. Own less.</span>
        </div>
      </section>

      {/* SEARCH AREA */}
      <section className="marketplace-content">
        <div className="market-heading">
          <div>
            <span className="market-section-label">THE COMMUNITY MARKET</span>
            <h2>Explore everything</h2>
            <p>Find something useful for your next idea.</p>
          </div>

          <button
            className="market-refresh"
            onClick={fetchListings}
            disabled={loading}
            type="button"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="market-toolbar">
          <div className="market-search">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search laptops, books, furniture..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />

            {keyword && (
              <button type="button" onClick={() => setKeyword("")}>
                <X size={17} />
              </button>
            )}
          </div>

          <div className="market-sort">
            <SlidersHorizontal size={17} />
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="newest">Default order</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="market-category-row">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={
                activeCategory === category
                  ? "market-category active"
                  : "market-category"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* LISTING TYPE FILTERS */}
        <div className="market-type-row">
          {[
            ["ALL", "All items"],
            ["FREE_LOAN", "Free borrowing"],
            ["RENT", "For rent"],
            ["SALE", "For sale"],
          ].map(([value, label]) => (
            <button
              type="button"
              key={value}
              className={
                activeType === value
                  ? "market-type active"
                  : "market-type"
              }
              onClick={() => setActiveType(value)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* RESULTS HEADER */}
        <div className="market-results-heading">
          <div>
            <h3>Discover items</h3>
            <span>
              Showing {filteredListings.length} of {listings.length} items
            </span>
          </div>

          {(keyword || activeCategory !== "All" || activeType !== "ALL") && (
            <button className="market-clear" onClick={clearFilters}>
              Clear filters <X size={15} />
            </button>
          )}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="market-state">
            <RefreshCw size={30} />
            <h3>Finding useful things...</h3>
            <p>Loading marketplace listings.</p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="market-state">
            <PackageSearch size={38} />
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button onClick={fetchListings} className="market-retry">
              Try again
            </button>
          </div>
        )}

        {/* EMPTY */}
        {!loading && !error && filteredListings.length === 0 && (
          <div className="market-state">
            <PackageSearch size={45} />
            <h3>
              {activeCategory === "All"
                ? "No items found"
                : `No ${activeCategory} available yet`}
            </h3>

            <p>
              {activeCategory === "All"
                ? "Try another search or change your filters."
                : `Be the first to add an item in ${activeCategory} to BorrowBox!`}
            </p>
            <button onClick={clearFilters} className="market-retry">
              Clear filters
            </button>
          </div>
        )}

        {/* PRODUCT GRID */}
        {!loading && !error && filteredListings.length > 0 && (
          <div className="market-product-grid">
            {filteredListings.map((item) => {
              const isSale = item.listingType === "SALE";
              const isRental = item.listingType === "RENT";
              const message = requestMessages[item.id];

              return (
                <article className="market-product-card" key={item.id}>
                  <Link
                    to={`/listings/${item.id}`}
                    className="market-product-image"
                  >
                    <img
                      src={item.imageUrl || getImage(item.category)}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = defaultImage;
                      }}
                    />

                    <span className={`market-product-badge ${isSale ? "sale" : isRental ? "rent" : "borrow"}`}>
                      {isSale ? "FOR SALE" : isRental ? "FOR RENT" : "FREE BORROW"}
                    </span>
                  </Link>

                  <div className="market-product-info">
                    <span className="market-product-category">
                      {item.category}
                    </span>

                    <h3>
                      <Link to={`/listings/${item.id}`} className="market-title-link">
                        {item.title}
                      </Link>
                    </h3>

                    <p className="market-product-description">
                      {item.description}
                    </p>

                    <div className="market-owner">
                      <span className="market-owner-avatar">
                        {item.ownerName?.charAt(0)?.toUpperCase() || "U"}
                      </span>
                      <span>{item.ownerName || "Community member"}</span>
                    </div>

                    <div className="market-product-bottom">
                      <div>
                        <strong className={isSale || isRental ? "market-price" : "market-free"}>
                          {isSale || isRental
                            ? `₹${Number(item.price || 0).toLocaleString("en-IN")}`
                            : "Free"}
                        </strong>
                        {isRental && <span className="market-price-note">Rental price</span>}
                        {isSale && <span className="market-price-note">One-time price</span>}
                      </div>

                      <ArrowUpRight size={19} />
                    </div>

                    <button
                      type="button"
                      className="market-request-button"
                      onClick={() => handleRequest(item)}
                      disabled={requestingId === item.id}
                    >
                      {requestingId === item.id
                        ? "Sending request..."
                        : isSale
                          ? "Request Purchase"
                          : isRental
                            ? "Request Rental"
                            : "Request to Borrow"}
                      <ArrowUpRight size={17} />
                    </button>

                    {message && (
                      <p className={message.success ? "market-request-success" : "market-request-error"}>
                        {message.text}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* BOTTOM CTA */}
      <section className="market-bottom-cta">
        <div>
          <span>HAVE SOMETHING USEFUL?</span>
          <h2>Give your items a new purpose.</h2>
          <p>List your belongings and let your community enjoy them.</p>
        </div>

        <a href="/create-listing" className="market-cta-button">
          List an item <ArrowUpRight size={19} />
        </a>
      </section>

    </main>
  );
}

export default Listings;
