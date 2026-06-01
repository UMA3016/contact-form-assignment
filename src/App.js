import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const initialState = {
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    priority: "",
    agree: false,
    newsletter: false,
  };

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case "fullName":
        if (!value.trim()) return "Full Name is required";
        if (value.length < 3) return "Minimum 3 characters";
        if (value.length > 50) return "Maximum 50 characters";
        return "";

      case "email":
        if (!/\S+@\S+\.\S+/.test(value))
          return "Enter valid email";
        return "";

      case "phone":
        if (!/^[6-9]\d{9}$/.test(value))
          return "Enter valid 10-digit Indian number";
        return "";

      case "subject":
        if (value.trim().length < 5)
          return "Minimum 5 characters";
        return "";

      case "message":
        if (value.trim().length < 20)
          return "Minimum 20 characters";
        if (value.length > 500)
          return "Maximum 500 characters";
        return "";

      case "priority":
        if (!value) return "Select priority";
        return "";

      default:
        return "";
    }
  };

  const validateForm = () => {
    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      if (
        key !== "agree" &&
        key !== "newsletter"
      ) {
        const error = validateField(
          key,
          formData[key]
        );

        if (error) newErrors[key] = error;
      }
    });

    if (!formData.agree) {
      newErrors.agree =
        "You must accept terms";
    }

    setErrors(newErrors);

    setIsValid(
      Object.keys(newErrors).length === 0
    );
  };

  useEffect(() => {
    validateForm();
  }, [formData]);

  const handleChange = (e) => {
    const { name, value, type, checked } =
      e.target;

    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isValid) {
      alert("Form Submitted Successfully!");

      console.log(formData);

      setFormData(initialState);
    }
  };

  const getInputClass = (field) => {
    if (!formData[field]) return "";

    return errors[field]
      ? "error"
      : "success";
  };

  return (
    <div className="container">
      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >
        <h1>Contact Form</h1>

        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={getInputClass(
              "fullName"
            )}
          />
          <small>{errors.fullName}</small>
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={getInputClass(
              "email"
            )}
          />
          <small>{errors.email}</small>
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={getInputClass(
              "phone"
            )}
          />
          <small>{errors.phone}</small>
        </div>

        <div className="form-group">
          <label>Subject</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={getInputClass(
              "subject"
            )}
          />

          <span className="counter">
            {
              formData.subject.split(
                " "
              ).filter(Boolean).length
            }
            /100 words
          </span>

          <small>{errors.subject}</small>
        </div>

        <div className="form-group">
          <label>Message</label>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className={getInputClass(
              "message"
            )}
          />

          <span className="counter">
            {formData.message.length}/500
            characters
          </span>

          <small>{errors.message}</small>
        </div>

        <div className="form-group">
          <label>Priority</label>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className={getInputClass(
              "priority"
            )}
          >
            <option value="">
              Select Priority
            </option>
            <option value="Low">
              Low
            </option>
            <option value="Medium">
              Medium
            </option>
            <option value="High">
              High
            </option>
          </select>

          <small>{errors.priority}</small>
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
          />

          <label>
            I agree to Terms &
            Conditions
          </label>
        </div>

        <small>{errors.agree}</small>

        <div className="checkbox-group">
          <input
            type="checkbox"
            name="newsletter"
            checked={formData.newsletter}
            onChange={handleChange}
          />

          <label>
            Subscribe Newsletter
          </label>
        </div>

        <button
          type="submit"
          disabled={!isValid}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;