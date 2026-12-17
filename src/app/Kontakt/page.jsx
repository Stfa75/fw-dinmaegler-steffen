"use client";

import { useState } from "react";
import "./ContactForm.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    navn: "",
    email: "",
    emne: "",
    besked: "",
    nyhedsbrev: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Sendt data:", formData);
    // Her kan du senere koble dit API-kald på
  };

  return (
    <>
      <div className="contact-form-container">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="navn">Navn</label>
              <input
                type="text"
                id="navn"
                name="navn"
                placeholder="Indtast dit navn"
                value={formData.navn}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Indtast din email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="emne">Emne</label>
            <input
              type="text"
              id="emne"
              name="emne"
              placeholder="Indtast emne"
              value={formData.emne}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="besked">Besked</label>
            <textarea
              id="besked"
              name="besked"
              placeholder="Indtast din besked..."
              rows={6}
              value={formData.besked}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-checkbox">
            <input
              type="checkbox"
              id="nyhedsbrev"
              name="nyhedsbrev"
              checked={formData.nyhedsbrev}
              onChange={handleChange}
            />
            <label htmlFor="nyhedsbrev">
              Ja tak, jeg vil gerne modtage Din Mæglers nyhedsbrev.
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Send besked
          </button>
        </form>
      </div>
    </>
  );
}
