
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  CheckCircle2,
  Dumbbell,
  House,
  Laptop,
  Leaf,
  Package,
  ShieldCheck,
  ShoppingBag,
  Wrench,
  Zap,
} from "lucide-react";
import api from "../services/api";

const categories = [
  {
    name: "Electronics",
    icon: Laptop,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=85",
    description: "Laptops, gadgets and more",
  },
  {
    name: "Books",
    icon: BookOpen,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&q=85",
    description: "Stories and knowledge",
  },
  {
    name: "Home & Living",
    icon: House,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700&q=85",
    description: "Make your space better",
  },
  {
    name: "Sports",
    icon: Dumbbell,
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=700&q=85",
    description: "Gear up and get moving",
  },
  {
    name: "Photography",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700&q=85",
    description: "Capture every moment",
  },
  {
    name: "Tools",
    icon: Wrench,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700&q=85",
    description: "Tools for every project",
  },
];

const fallbackImage =
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=85";

function Home() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedListings = async () => {
      try {
        const response = await api.get("/listings");
        setListings(
          [...response.data]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 3)
        );
      } catch (error) {
        console.error("Unable to load featured listings", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedListings();
  }, []);

  const getPrice = (item) => {
    if (item.listingType === "FREE_LOAN") return "Free";
    return `₹${Number(item.price || 0).toLocaleString("en-IN")}`;
  };

  const getListingType = (item) => {
    if (item.listingType === "SALE") return "FOR SALE";
    if (item.listingType === "RENT") return "FOR RENT";
    return "FREE BORROW";
  };

  return (
    <main className="bb-home">

      {/* HERO */}
      <section className="bb-new-hero">
        <div className="bb-new-hero-content">
          <span className="bb-new-eyebrow">
            <span></span> THE COMMUNITY MARKETPLACE
          </span>

          <h1>
            Don't buy it.
            <br />
            <span>Borrow it.</span>
            <br />
            Or share it.
          </h1>

          <p>
            Discover a smarter way to get what you need.
            Borrow, rent and sell useful things with people
            in your community.
          </p>

          <div className="bb-new-hero-actions">
            <Link to="/listings" className="bb-new-primary-btn">
              Explore marketplace <ArrowRight size={18} />
            </Link>
            <Link to="/create-listing" className="bb-new-secondary-btn">
              <Package size={18} /> List your item
            </Link>
          </div>

          <div className="bb-new-trust">
            <ShieldCheck size={18} />
            A smarter, more sustainable way to share.
          </div>
        </div>

        <div className="bb-new-hero-image">
          <img
            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&q=90"
            alt="Laptop and workspace"
          />

          <div className="bb-hero-floating bb-hero-floating-top">
            <span className="bb-floating-symbol">
              <Leaf size={22} />
            </span>
            <div>
              <strong>Share more</strong>
              <small>Waste a little less</small>
            </div>
          </div>

          <div className="bb-hero-floating bb-hero-floating-bottom">
            <span className="bb-floating-symbol">
              <ShoppingBag size={22} />
            </span>
            <div>
              <strong>Find what you need</strong>
              <small>Borrow · Rent · Buy</small>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bb-new-benefits">
        <div>
          <Package size={23} />
          <span><strong>Access more</strong><small>Own less</small></span>
        </div>
        <div>
          <Zap size={23} />
          <span><strong>Save money</strong><small>Spend smarter</small></span>
        </div>
        <div>
          <Leaf size={23} />
          <span><strong>Reuse more</strong><small>Waste less</small></span>
        </div>
        <div>
          <CheckCircle2 size={23} />
          <span><strong>Community first</strong><small>Share together</small></span>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bb-new-section">
        <div className="bb-new-section-heading">
          <div>
            <span className="bb-new-label">EXPLORE CATEGORIES</span>
            <h2>What are you looking for?</h2>
            <p>Find something useful for your next project or adventure.</p>
          </div>
          <Link to="/listings" className="bb-new-view-link">
            View all items <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="bb-new-category-grid">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                to={`/listings?category=${encodeURIComponent(category.name)}`}
                className="bb-new-category-card"
                key={category.name}
              >
                <img src={category.image} alt={category.name} loading="lazy" />
                <div className="bb-new-category-overlay">
                  <Icon size={23} />
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <ArrowUpRight size={20} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="bb-new-featured">
        <div className="bb-new-section-heading">
          <div>
            <span className="bb-new-label">FROM YOUR COMMUNITY</span>
            <h2>Discover useful finds.</h2>
            <p>Explore items currently shared by BorrowBox members.</p>
          </div>
          <Link to="/listings" className="bb-new-view-link">
            Explore marketplace <ArrowUpRight size={18} />
          </Link>
        </div>

        {loading ? (
          <p className="bb-featured-message">Loading available items...</p>
        ) : listings.length === 0 ? (
          <div className="bb-featured-empty">
            <Package size={35} />
            <h3>New finds are on their way.</h3>
            <p>Be the first to share something with your community.</p>
            <Link to="/create-listing" className="bb-new-primary-btn">
              List an item <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <div className="bb-new-product-grid">
            {listings.map((item) => (
              <article className="bb-new-product-card" key={item.id}>
                <Link to="/listings" className="bb-new-product-image">
                  <img
                    src={item.imageUrl || fallbackImage}
                    alt={item.title}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src = fallbackImage;
                    }}
                  />
                  <span>{getListingType(item)}</span>
                </Link>

                <div className="bb-new-product-info">
                  <small>{item.category || "COMMUNITY ITEM"}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="bb-new-product-owner">
                    <span>{item.ownerName?.charAt(0)?.toUpperCase() || "U"}</span>
                    {item.ownerName || "Community member"}
                  </div>
                  <div className="bb-new-product-bottom">
                    <strong>{getPrice(item)}</strong>
                    <Link to="/listings">
                      View item <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section className="bb-new-how">
        <div className="bb-new-section-heading bb-new-centered">
          <div>
            <span className="bb-new-label">SIMPLE BY DESIGN</span>
            <h2>Sharing made simple.</h2>
            <p>Three easy ways to make the most of BorrowBox.</p>
          </div>
        </div>

        <div className="bb-new-steps">
          <div>
            <span>01</span>
            <Package size={30} />
            <h3>Borrow</h3>
            <p>Get temporary access to useful items without buying them.</p>
          </div>
          <div>
            <span>02</span>
            <ArrowRight size={30} />
            <h3>Rent</h3>
            <p>Use what you need for a while and pay only for access.</p>
          </div>
          <div>
            <span>03</span>
            <Leaf size={30} />
            <h3>Buy & Sell</h3>
            <p>Find pre-owned items or give your unused things a new home.</p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bb-new-cta">
        <div>
          <span>YOUR NEXT GREAT FIND STARTS HERE</span>
          <h2>Have something worth sharing?</h2>
          <p>List your item and give it a second life in your community.</p>
        </div>
        <Link to="/create-listing">
          Start sharing <ArrowRight size={18} />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="bb-new-footer">
        <div>
          <Link to="/" className="bb-new-footer-brand">BorrowBox.</Link>
          <p>Share more. Waste less. Live better.</p>
        </div>
        <div>
          <Link to="/listings">Explore</Link>
          <Link to="/create-listing">List an item</Link>
          <Link to="/requests">My requests</Link>
        </div>
        <span>© {new Date().getFullYear()} BorrowBox</span>
      </footer>

    </main>
  );
}

export default Home;
