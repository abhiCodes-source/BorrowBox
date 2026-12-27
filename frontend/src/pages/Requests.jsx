
import { useEffect, useState } from "react";
import api from "../services/api";

function Requests() {
  const [myRequests, setMyRequests] = useState([]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [activeTab, setActiveTab] = useState("received");

  const fetchRequests = async () => {
    setLoading(true);
    setError("");

    try {
      const [myResponse, receivedResponse] = await Promise.all([
        api.get("/requests/my"),
        api.get("/requests/received"),
      ]);

      setMyRequests(myResponse.data);
      setReceivedRequests(receivedResponse.data);
    } catch (err) {
      setError("Unable to load requests. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateStatus = async (requestId, status) => {
    setUpdatingId(requestId);
    setError("");

    try {
      await api.patch(
        `/requests/${requestId}/status?status=${status}`
      );

      await fetchRequests();
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Unable to update request."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusClass = (status) => {
    return `request-status status-${status.toLowerCase()}`;
  };

  const RequestCard = ({ request, received }) => (
    <article className="modern-request-card">
      <div className="request-card-top">
        <div className="request-icon">
          {request.requestType === "BORROW" ? "↗" : "₹"}
        </div>

        <span className={getStatusClass(request.status)}>
          {request.status}
        </span>
      </div>

      <div className="request-card-content">
        <span className="request-eyebrow">
          {request.requestType} REQUEST
        </span>

        <h3>{request.listingTitle}</h3>

        <p className="request-person">
          {received ? "Requested by" : "Item owner"}
          <strong>
            {received ? request.requesterName : "Other user"}
          </strong>
        </p>
      </div>

      <div className="request-card-footer">
        <span>Request #{request.id}</span>

        {received && request.status === "PENDING" ? (
          <div className="modern-request-actions">
            <button
              className="modern-approve-button"
              disabled={updatingId === request.id}
              onClick={() => updateStatus(request.id, "APPROVED")}
            >
              {updatingId === request.id ? "Updating..." : "Approve"}
            </button>

            <button
              className="modern-reject-button"
              disabled={updatingId === request.id}
              onClick={() => updateStatus(request.id, "REJECTED")}
            >
              Reject
            </button>
          </div>
        ) : (
          <span className="request-view-label">
            {request.status === "PENDING"
              ? "Awaiting response"
              : "Request updated"}
          </span>
        )}
      </div>
    </article>
  );

  const displayedRequests =
    activeTab === "received" ? receivedRequests : myRequests;

  return (
    <main className="modern-requests-page">
      <div className="requests-hero">
        <div>
          <span className="requests-eyebrow">
            YOUR MARKETPLACE ACTIVITY
          </span>

          <h1>Requests & Activity.</h1>

          <p>
            Keep track of your borrowing, renting and selling
            interactions in one place.
          </p>
        </div>

        <button
          className="requests-refresh-button"
          onClick={fetchRequests}
          disabled={loading}
        >
          ↻ {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      <div className="requests-stats">
        <div className="request-stat-card">
          <span className="request-stat-icon">↓</span>
          <div>
            <p>Requests received</p>
            <h2>{receivedRequests.length}</h2>
          </div>
        </div>

        <div className="request-stat-card">
          <span className="request-stat-icon">↑</span>
          <div>
            <p>Requests sent</p>
            <h2>{myRequests.length}</h2>
          </div>
        </div>

        <div className="request-stat-card">
          <span className="request-stat-icon">◷</span>
          <div>
            <p>Pending requests</p>
            <h2>
              {[...myRequests, ...receivedRequests].filter(
                (request) => request.status === "PENDING"
              ).length}
            </h2>
          </div>
        </div>
      </div>

      {error && (
        <div className="requests-error">
          {error}
        </div>
      )}

      <section className="requests-main-panel">
        <div className="requests-panel-heading">
          <div>
            <h2>Your requests</h2>
            <p>Manage all your marketplace interactions.</p>
          </div>

          <div className="requests-tabs">
            <button
              className={activeTab === "received" ? "active" : ""}
              onClick={() => setActiveTab("received")}
            >
              Received ({receivedRequests.length})
            </button>

            <button
              className={activeTab === "sent" ? "active" : ""}
              onClick={() => setActiveTab("sent")}
            >
              Sent ({myRequests.length})
            </button>
          </div>
        </div>

        {loading ? (
          <div className="requests-empty">
            <h3>Loading requests...</h3>
            <p>Please wait while we fetch your activity.</p>
          </div>
        ) : displayedRequests.length === 0 ? (
          <div className="requests-empty">
            <div className="requests-empty-icon">📦</div>
            <h3>
              {activeTab === "received"
                ? "No requests received yet"
                : "No requests sent yet"}
            </h3>
            <p>
              {activeTab === "received"
                ? "When someone requests one of your items, it will appear here."
                : "Explore the marketplace and request an item to see it here."}
            </p>
          </div>
        ) : (
          <div className="modern-request-grid">
            {displayedRequests.map((request) => (
              <RequestCard
                key={request.id}
                request={request}
                received={activeTab === "received"}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Requests;
