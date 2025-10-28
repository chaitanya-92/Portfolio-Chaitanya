import React, { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    query: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-grid p-6 rounded-xl shadow-lg">
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        className="p-3 rounded-lg border bg-transparent"
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        className="p-3 rounded-lg border bg-transparent"
      />
      <input
        type="tel"
        name="phone"
        placeholder="Your Phone"
        value={formData.phone}
        onChange={handleChange}
        className="p-3 rounded-lg border bg-transparent"
      />
      <textarea
        name="query"
        placeholder="Your Query"
        value={formData.query}
        onChange={handleChange}
        className="p-3 rounded-lg border bg-transparent"
      />
      <button
        type="submit"
        className="p-3 rounded-lg bg-black text-yellow-400 font-semibold"
      >
        Submit
      </button>
    </form>
  );
}
