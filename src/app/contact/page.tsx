import React from "react";

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-playfair font-bold text-center text-gray-900 mb-6">
        Contact Us
      </h1>
      <p className="text-lg text-gray-600 font-inter text-center mb-10">
        We'd love to hear from you! Fill out the form below or reach us directly
        at{" "}
        <a
          href="mailto:hello@anonymerveille.us"
          className="text-light-purple-600 underline"
        >
          hello@anonymerveille.us
        </a>
        .
      </p>
      <form className="bg-white rounded-xl shadow-md p-8 space-y-6 border border-gray-100">
        <div>
          <label className="block text-gray-700 font-inter mb-2" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-purple-500 focus:border-transparent font-inter text-sm"
          />
        </div>
        <div>
          <label
            className="block text-gray-700 font-inter mb-2"
            htmlFor="email"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-purple-500 focus:border-transparent font-inter text-sm"
          />
        </div>
        <div>
          <label
            className="block text-gray-700 font-inter mb-2"
            htmlFor="message"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-purple-500 focus:border-transparent font-inter text-sm"
          />
        </div>
        <button type="submit" className="btn-primary w-full text-lg">
          Send Message
        </button>
      </form>
      <div className="mt-12 text-center text-gray-500 font-inter">
        <p>Or reach us at:</p>
        <p className="mt-2">123 Fashion Ave, New York, NY 10001</p>
        <p>Phone: (555) 123-4567</p>
      </div>
    </div>
  );
}
