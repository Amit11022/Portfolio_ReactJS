import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess("");
      return;
    }

    setErrors({});
    setSuccess("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="contact-section" id="contact">
      <h1 className="section-title">
        Contact Me
      </h1>

      <form
        className="contact-form"
        onSubmit={handleSubmit}>

        <div className="form-group">
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}/>
          {errors.name && <p>{errors.name}</p>}
        </div>

        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}/>
          {errors.email && <p>{errors.email}</p>}
        </div>

        <div className="form-group">
          <textarea
            name="message"
            rows="5"
            placeholder="Enter Message"
            value={formData.message}
            onChange={handleChange}/>
          {errors.message && <p>{errors.message}</p>}
        </div>

        <button
          type="submit"
          className="submit-btn">Send Message</button>
          
      </form>

      {success && (
        <h3 className="success-message">
          {success}
        </h3>
      )}
    </section>
  );
}

export default Contact;