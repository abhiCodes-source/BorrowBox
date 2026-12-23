import { useEffect, useState } from "react";
import api from "../services/api";

function Requests() {
  const [myRequests, setMyRequests] = useState([]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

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

  const RequestCard = ({ request, received }) => (
    <div className="request-card">
      <h3>{request.listingTitle}</h3>

      <p>
        <strong>Type:</strong> {request.requestType}
      </p>

      <p>
        <strong>{received ? "Requested by" : "Requested item owner"}:</strong>{" "}
        {received ? request.requesterName : "Other user"}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        <span className={`status-${request.status.toLowerCase()}`}>
          {request.status}
        </span>
      </p>

      {received && request.status === "PENDING" && (
        <div className="request-actions">
          <button
            className="approve-button"
            disabled={updatingId === request.id}
            onClick={() => updateStatus(request.id, "APPROVED")}
          >
            Approve
          </button>

          <button
            className="reject-button"
            disabled={updatingId === request.id}
            onClick={() => updateStatus(request.id, "REJECTED")}
          >
            Reject
          </button>
        </div>
      )}

      {updatingId === request.id && <p>Updating...</p>}
    </div>
  );

  return (
    <div className="requests-page">
      <h1>Manage Requests</h1>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading requests...</p>
      ) : (
        <>
          <section>
            <h2>Requests Received</h2>

            {receivedRequests.length === 0 ? (
              <p>No requests received yet.</p>
            ) : (
              <div className="request-grid">
                {receivedRequests.map((request) => (
                  <RequestCard
                    key={request.id}
                    request={request}
                    received={true}
                  />
                ))}
              </div>
            )}
          </section>

          <section>
            <h2>Requests Sent</h2>

            {myRequests.length === 0 ? (
              <p>You haven't sent any requests yet.</p>
            ) : (
              <div className="request-grid">
                {myRequests.map((request) => (
                  <RequestCard
                    key={request.id}
                    request={request}
                    received={false}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default Requests;