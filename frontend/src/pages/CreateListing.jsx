import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CreateListing() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    listingType: "FREE_LOAN",
    price: "",
    imageUrl: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/listings", {
        ...formData,
        price:
          formData.listingType === "FREE_LOAN"
            ? 0
            : Number(formData.price),
      });

      alert("Listing created successfully!");
      navigate("/listings");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Unable to create listing. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Add Your Item</h1>
        <p>Share, rent or sell something in your community.</p>

        {error && <div className="error-message">{error}</div>}

        <label>Item Title</label>
        <input
          name="title"
          placeholder="e.g. Dell Laptop"
          value={formData.title}
          onChange={handleChange}
          maxLength={150}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Describe your item..."
          value={formData.description}
          onChange={handleChange}
          maxLength={2000}
          required
        />

        <label>Category</label>
        <input
          name="category"
          placeholder="e.g. Electronics"
          value={formData.category}
          onChange={handleChange}
          required
        />
        <label>Item Image URL</label>
        <input
          type="url"
          name="imageUrl"
          placeholder="https://example.com/item-image.jpg"
          value={formData.imageUrl}
          onChange={handleChange}
        />
        <small>Paste a direct link to your item's image.</small>
        <label>Listing Type</label>
        <select
          name="listingType"
          value={formData.listingType}
          onChange={handleChange}
        >
          <option value="FREE_LOAN">Free Loan</option>
          <option value="RENT">Rent</option>
          <option value="SALE">Sale</option>
        </select>

        {formData.listingType !== "FREE_LOAN" && (
          <>
            <label>
              Price (₹)
            </label>
            <input
              type="number"
              name="price"
              min="0.01"
              step="0.01"
              placeholder="Enter price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Publishing..." : "Publish Listing"}
        </button>
      </form>
    </div>
  );
}

export default CreateListing;