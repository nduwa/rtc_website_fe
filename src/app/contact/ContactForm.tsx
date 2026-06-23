"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wire to RTC's email/endpoint or CMS form handler before launch.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="card p-10 text-center">
        <h3 className="font-display text-2xl text-forest">Thank you</h3>
        <p className="body-text mt-3">
          Your message has been received. Our team will be in touch shortly.
        </p>
        <button onClick={() => setSubmitted(false)} className="btn-ghost mt-6">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-7 md:p-9">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="First Name" name="firstName" placeholder="Jane" required />
        <Field label="Last Name" name="lastName" placeholder="Doe" required />
      </div>
      <div className="mt-5">
        <Field label="Email Address" name="email" type="email" placeholder="jane@roastery.com" required />
      </div>
      <div className="mt-5">
        <Field label="Company / Organization" name="company" placeholder="Company Name" />
      </div>
      <div className="mt-5">
        <label className="block text-[13px] font-semibold text-charcoal mb-2">Inquiry Type</label>
        <select
          name="inquiryType"
          className="w-full border border-black/15 bg-white px-4 py-3 text-[14px] text-charcoal focus:border-tan focus:outline-none transition-colors"
        >
          <option>Sourcing &amp; Trade</option>
          <option>Partnership</option>
          <option>Media</option>
          <option>General Inquiry</option>
          <option>Other</option>
        </select>
      </div>
      <div className="mt-5">
        <label className="block text-[13px] font-semibold text-charcoal mb-2">Message</label>
        <textarea
          name="message"
          rows={5}
          placeholder="How can we help you?"
          className="w-full border border-black/15 bg-white px-4 py-3 text-[14px] text-charcoal focus:border-tan focus:outline-none transition-colors resize-none"
        />
      </div>
      <button type="submit" className="btn-forest w-full justify-center mt-7">
        Send Message <Send size={16} />
      </button>
    </form>
  );
}

function Field({
  label, name, type = "text", placeholder, required,
}: {
  label: string; name: string; type?: string; placeholder?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[13px] font-semibold text-charcoal mb-2">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full border border-black/15 bg-white px-4 py-3 text-[14px] text-charcoal focus:border-tan focus:outline-none transition-colors"
      />
    </div>
  );
}
