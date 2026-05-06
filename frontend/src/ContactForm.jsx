import "./ContactForm.css";
import { useState } from "react";
import axios from "axios";

function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "",
    status: "",
    emailStatus: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/contacts",
        formData
      );

      alert("Contact Saved Successfully");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        gender: "",
        status: "",
        emailStatus: "",
      });
    } catch (error) {
      console.log(error);
      alert("Error Saving Contact");
    }
  };

  return (
    <div className="container">
      <form className="form-box" onSubmit={handleSubmit}>
        <h1>Contact Form</h1>

        <div className="input-group">
          <div className="input-field">
            <label>First Name</label>

            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-field">
            <label>Last Name</label>

            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="input-group">
          <div className="input-field">
            <label>Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-field">
            <label>Phone</label>

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="radio-section">
          <div>
            <h2>Gender</h2>

            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                onChange={handleChange}
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                onChange={handleChange}
              />
              Female
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Prefer not to say"
                onChange={handleChange}
              />
              Prefer not to say
            </label>
          </div>

          <div>
            <h2>Status</h2>

            <label>
              <input
                type="radio"
                name="status"
                value="Active"
                onChange={handleChange}
              />
              Active
            </label>

            <label>
              <input
                type="radio"
                name="status"
                value="Inactive"
                onChange={handleChange}
              />
              Inactive
            </label>

            <label>
              <input
                type="radio"
                name="status"
                value="Converted"
                onChange={handleChange}
              />
              Converted
            </label>
          </div>
        </div>

        <div className="email-status">
          <h2>Email Status</h2>

          <label>
            <input
              type="radio"
              name="emailStatus"
              value="Sent"
              onChange={handleChange}
            />
            Sent
          </label>

          <label>
            <input
              type="radio"
              name="emailStatus"
              value="Received"
              onChange={handleChange}
            />
            Received
          </label>
        </div>

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default ContactForm;