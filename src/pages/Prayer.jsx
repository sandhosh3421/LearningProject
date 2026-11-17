
import React, { useEffect, useState } from "react";
import {
  getPrayerRequests,
  submitPrayerRequest,
  deletePrayerRequest,
} from "../services/prayerService";

function Prayer() {
  const [requests, setRequests] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    location: "",
    description: "",
  });

  const loadRequests = async () => {
    try {
      setError("");
      const data = await getPrayerRequests();
      setRequests(data);
    } catch (err) {
      setError(err.response?.data?.error || "Could not load prayer requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleChange = (e) => {
    setFormData((old) => ({
      ...old,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await submitPrayerRequest({
        name: formData.name.trim(),
        mobile: formData.mobile.trim(),
        location: formData.location.trim() || null,
        description: formData.description.trim(),
      });

      setFormData({
        name: "",
        mobile: "",
        location: "",
        description: "",
      });
      setShowModal(false);
      await loadRequests();
    } catch (err) {
      setError(err.response?.data?.error || "Prayer request failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this pending prayer request?")) return;

    try {
      await deletePrayerRequest(id);
      await loadRequests();
    } catch (err) {
      setError(err.response?.data?.error || "Could not delete request");
    }
  };

  return (
    <div className="container py-3">
      <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
        <h4 className="mb-0 brand-title">Your Requests</h4>
        <button className="btn btn-light" onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-lg me-1" /> New
        </button>
      </div>

      {error && <p className="text-danger mt-3">{error}</p>}
      {loading && <p className="py-4">Loading prayer requests...</p>}

      {!loading && requests.length === 0 && (
        <div className="text-center py-5">
          <i className="bi bi-chat-heart text-secondary" style={{ fontSize: 50 }} />
          <h5 className="mt-3">No Prayer Requests Yet</h5>
          <p className="text-secondary">Your submitted requests will appear here.</p>
        </div>
      )}

      <div className="row g-3 mt-2">
        {requests.map((request) => (
          <div className="col-12" key={request.id}>
            <div className="card p-3">
              <div className="d-flex justify-content-between">
                <strong>{request.name}</strong>
                <span className="badge bg-secondary">{request.status}</span>
              </div>
              <p className="mb-1 mt-2">{request.description}</p>
              <small className="text-secondary">
                {request.location || "Location not provided"} · {request.mobile}
              </small>
              {request.status === "pending" && (
                <button
                  className="btn btn-sm btn-outline-danger mt-2 align-self-start"
                  onClick={() => handleDelete(request.id)}
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-dialog-scrollable"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">New Prayer Request</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                />
              </div>

              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Name *</label>
                    <input className="form-control" name="name" value={formData.name} onChange={handleChange} required />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Mobile Number *</label>
                    <input className="form-control" name="mobile" type="tel" value={formData.mobile} onChange={handleChange} required />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Location</label>
                    <input className="form-control" name="location" value={formData.location} onChange={handleChange} />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Prayer Description *</label>
                    <textarea className="form-control" name="description" rows="4" value={formData.description} onChange={handleChange} required />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)} >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={submitting} >
                    {submitting ? "Submitting..." : "Submit Request"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      <button type="button" className="add-prayer-btn" onClick={()=>setShowModal(true)}>+ Add Prayer Request</button>
    </div>
  );
}

export default Prayer;
