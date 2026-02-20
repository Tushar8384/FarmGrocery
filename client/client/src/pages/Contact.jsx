import React, { useState } from 'react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Keep optimistic local confirmation now; swap with real API response when backend is wired.
    // Future enhancement: Send message via backend API
    setSubmitted(true);
  };

  return (
    <div className="py-12 px-4 max-w-2xl mx-auto">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-2 text-center">Get in Touch</h1>
      <p className="text-center text-gray-600 mb-6">
        Feel free to reach out with any questions or feedback.
      </p>

      {/* Form Section */}
      {submitted ? (
        <div className="bg-green-100 text-green-800 p-6 rounded shadow text-center">
          <h2 className="text-xl font-semibold mb-2">Message Sent!</h2>
          <p>Thank you for reaching out. We’ll get back to you shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-2 border rounded"
            required
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-2 border rounded"
            rows="5"
            required
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Send
          </button>
        </form>
      )}

      {/* Contact Info Section */}
      <div className="mt-10 text-sm text-gray-700 space-y-2 border-t pt-6">
        <p><strong>Email:</strong> support@farmgrocery.in</p>
        <p><strong>Phone:</strong> +91-9368275895</p>
        <p><strong>Support Hours:</strong> Monday to Saturday, 9:00 AM – 6:00 PM</p>
      </div>
    </div>
  );
};

export default Contact;
