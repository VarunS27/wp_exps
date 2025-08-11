import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import "./form.css";

function UserInfoForm() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [location, setLocation] = useState("");
  const [hobby, setHobby] = useState("");
  const [submittedData, setSubmittedData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const userData = { name, age, location, hobby };
    setSubmittedData(userData);

    toast.success("Data submitted successfully!");
    setIsModalOpen(true);

    setName("");
    setAge("");
    setLocation("");
    setHobby("");
  };

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <div className="form-background">
        {/* Decorative Circles */}
        <div className="circle circle-purple"></div>
        <div className="circle circle-teal"></div>

        {/* Dotted Pattern */}
        <div className="dots-pattern"></div>

        {/* Form Container */}
        <div className="form-container">
          <h1 className="form-title">User Information Form</h1>
          <form className="form-content" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="form-label">Name:</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="form-input"
              />
            </div>
            <div>
              <label htmlFor="age" className="form-label">Age:</label>
              <input
                type="number"
                id="age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
                className="form-input"
              />
            </div>
            <div>
              <label htmlFor="location" className="form-label">Location:</label>
              <input
                type="text"
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                className="form-input"
              />
            </div>
            <div>
              <label htmlFor="hobby" className="form-label">Hobby:</label>
              <input
                type="text"
                id="hobby"
                value={hobby}
                onChange={(e) => setHobby(e.target.value)}
                required
                className="form-input"
              />
            </div>
            <button type="submit" className="form-button">Submit</button>
          </form>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && submittedData && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal-title">Submitted Info</h2>
            <p><strong>Name:</strong> {submittedData.name}</p>
            <p><strong>Age:</strong> {submittedData.age}</p>
            <p><strong>Location:</strong> {submittedData.location}</p>
            <p><strong>Hobby:</strong> {submittedData.hobby}</p>
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default UserInfoForm;
