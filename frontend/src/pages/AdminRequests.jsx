import { useEffect, useState } from "react";
import api from "../services/api";
import {
  Title,
  Muted,
  Card,
  Button,
  SecondaryButton,
  ErrorText,
} from "../styles";

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadRequests() {
    setError("");
    try {
      const response = await api.get("/user/admin-requests");
      setRequests(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not load admin requests",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRequests();
  }, []);

  async function decide(id, decision) {
    setError("");
    try {
      await api.patch(`/user/admin-requests/${id}`, { decision });
      await loadRequests();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not update admin request",
      );
    }
  }

  return (
    <>
      <Title>Admin requests</Title>
      <Muted>Review requests from people who want admin access.</Muted>
      {error && <ErrorText role="alert">{error}</ErrorText>}
      {loading ? (
        <Card style={{ marginTop: 20 }}>Loading requests...</Card>
      ) : requests.length === 0 ? (
        <Card style={{ marginTop: 20 }}>There are no pending admin requests.</Card>
      ) : (
        <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
          {requests.map((request) => (
            <Card
              key={request._id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div>
                <strong>{request.name}</strong>
                <Muted>{request.email}</Muted>
                {request.createdAt && (
                  <Muted>
                    Requested {new Date(request.createdAt).toLocaleString("en-IN", {
                      timeZone: "Asia/Kolkata",
                      dateStyle: "medium",
                      timeStyle: "short",
                    })} IST
                  </Muted>
                )}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Button
                  type="button"
                  onClick={() => decide(request._id, "approve")}
                >
                  Approve
                </Button>
                <SecondaryButton
                  type="button"
                  onClick={() => decide(request._id, "reject")}
                >
                  Reject
                </SecondaryButton>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
