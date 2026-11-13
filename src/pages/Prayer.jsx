
import React, { useState } from "react";

function Prayer() {
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile_number: "",
    location: "",
    prayer_description: "",
  });

  const openModal = () => setShowModal(true);

  const closeModal = () => {
    setShowModal(false);
    setFormData({
      name: "",
      mobile_number: "",
      location: "",
      prayer_description: "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Prayer request form is ready for submission.");
    closeModal();
  };

  return (
    <div className="container py-3">

      <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
        <h4 className="mb-0">Your Requests</h4>

        <button className="btn btn-light" onClick={openModal}>
          <i className="bi bi-plus-lg me-1"></i>New</button>
      </div>

      <div className="text-center py-5">
        <i className="bi bi-chat-heart text-secondary" style={{ fontSize: "50px" }}></i>
        <h5 className="mt-3">No Prayer Requests Yet</h5>
        <p className="text-secondary">
          Your submitted prayer requests will appear here.
        </p>
      </div>

      <div className="d-flex"><button className="btn btn-success rounded-pill shadow position-fixed"
        style={{bottom: "25px",right: "25px",zIndex: 1000,}} onClick={openModal}>
        <i className="bi bi-plus-circle me-2"></i>Add Prayer Request</button></div>

      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} onClick={closeModal}>
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable"
            onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">New Prayer Request</h5>
                <button type="button" className="btn-close" onClick={closeModal}></button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Name *</label>
                    <input type="text" name="name" className="form-control" placeholder="Enter your name"
                      value={formData.name} onChange={handleChange} required/>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Mobile Number *</label>
                    <input type="tel" name="mobile_number" className="form-control" placeholder="Enter mobile number"
                      value={formData.mobile_number} onChange={handleChange} required/>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Location *</label>
                    <input type="text" name="location" className="form-control" placeholder="Enter your location"
                      value={formData.location} onChange={handleChange} required/>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Prayer Description *</label>
                    <textarea name="prayer_description" className="form-control" rows="4" placeholder="Write your prayer request here..."
                      value={formData.prayer_description} onChange={handleChange} required></textarea>
                  </div>

                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Submit Request</button>
                </div>

              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Prayer;
