"use client";

import { useState } from "react";

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400 text-gray-900 placeholder-slate-400 text-sm transition-all duration-200 bg-white";

const projectTypes = [
  "Home Renovation",
  "Roofing & Repairs",
  "Interior Remodeling",
  "General Maintenance",
  "Other",
];

export default function ContactPageForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", projectType: "", message: "" });
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 gap-5">
        <div className="w-16 h-16 bg-green-50 border border-green-100 rounded-full flex items-center justify-center">
          <svg
            className="w-8 h-8 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Message Received!
          </h3>
          <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
            Thank you for reaching out. We&apos;ll review your request and get
            back to you within 1 business day.
          </p>
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="text-orange-500 hover:text-orange-600 text-sm font-semibold transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name <span className="text-orange-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="John Smith"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address <span className="text-orange-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="john@example.com"
            className={inputClass}
          />
        </div>
      </div>

      {/* Phone + Project Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="(555) 000-0000"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Type <span className="text-orange-500">*</span>
          </label>
          <select
            name="projectType"
            value={form.projectType}
            onChange={handleChange}
            required
            className={`${inputClass} cursor-pointer`}
          >
            <option value="" disabled>
              Select a service...
            </option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Project Details <span className="text-orange-500">*</span>
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={6}
          placeholder="Tell us about your project — what you need, your timeline, any specific requirements..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-orange-500/20 text-base mt-2"
      >
        Send Message
      </button>

      <p className="text-xs text-slate-400 text-center">
        Free estimates available. We typically respond within 1 business day.
      </p>
    </form>
  );
}
