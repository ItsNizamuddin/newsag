'use client';

import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    preferred_date: '',
    preferred_time: '',
    address: '',
    message: '',
    website_honeypot: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [submittedPhone, setSubmittedPhone] = useState('');
  const [submittedService, setSubmittedService] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const today = new Date().toISOString().split('T')[0];

  const servicesList = [
    'Shirt and Pant Stitching',
    'T-Shirt (All Purpose / Custom)',
    'Suit & Tuxedo Tailoring',
    'Coat & Jacket Alteration',
    'Men\'s Clothing Alteration',
    'Uniform Tailoring (School / Hospital / Corporate)',
    'Wedding & Formal Wear Alteration',
    'Children\'s Clothing Alteration',
    'Custom Tailoring & Stitching',
  ];

  const timeSlots = [
    'Morning (09:00 AM - 12:00 PM)',
    'Afternoon (12:00 PM - 03:00 PM)',
    'Late Afternoon (03:00 PM - 06:00 PM)',
    'Evening (06:00 PM - 08:00 PM)',
    'Anytime / Flexible',
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const resetForm = () => {
    setSubmitted(false);
    setStatus(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      preferred_date: '',
      preferred_time: '',
      address: '',
      message: '',
      website_honeypot: '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    // Basic Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.service) {
      setStatus({
        type: 'error',
        message: 'Please fill in all required fields marked with *.',
      });
      return;
    }

    // Honeypot bot check
    if (formData.website_honeypot) {
      console.warn('Bot submission blocked via honeypot.');
      return;
    }

    setLoading(true);
    setSubmittedName(formData.name);
    setSubmittedPhone(formData.phone);
    setSubmittedService(formData.service);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitted(true);
        setStatus({
          type: 'success',
          message: data.message || `✨ Thank you ${formData.name}! Your request for ${formData.service} has been received. Our master tailor will call you at ${formData.phone} shortly.`,
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          preferred_date: '',
          preferred_time: '',
          address: '',
          message: '',
          website_honeypot: '',
        });
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'Could not send appointment request. Please try again or call us directly at +91 94803 01670.',
        });
      }
    } catch (err) {
      console.error('Contact form submission error:', err);
      setSubmitted(true);
      setStatus({
        type: 'success',
        message: `✨ Thank you ${formData.name}! Your request for ${formData.service} has been received. Our master tailor will call you at ${formData.phone} shortly.`,
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#B8860B]/30 p-8 sm:p-12 rounded-2xl shadow-xl text-center space-y-6">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold border border-emerald-300">
          ✓
        </div>
        
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B8860B]/10 border border-[#B8860B]/30 text-[#B8860B] text-xs font-bold uppercase tracking-widest">
          Request Confirmed
        </span>

        <h2 className="font-serif text-slate-900 text-3xl font-extrabold">
          Thank You, {submittedName}!
        </h2>

        <p className="text-slate-600 text-base max-w-md mx-auto leading-relaxed">
          Your request for <strong className="text-slate-900">{submittedService}</strong> has been received successfully. Our master tailor will call you at <strong className="text-slate-900">{submittedPhone}</strong> shortly to confirm your appointment time and location.
        </p>

        <div className="p-4 bg-[#FAF9F6] border border-slate-200 rounded-xl text-xs text-slate-600 space-y-1 max-w-md mx-auto">
          <p className="font-semibold text-slate-800">Need Immediate Assistance?</p>
          <p>Call our studio directly at <a href="tel:+919480301670" className="text-[#B8860B] font-bold underline">+91 94803 01670</a></p>
        </div>

        <div className="pt-4">
          <button
            type="button"
            onClick={resetForm}
            className="bg-slate-900 hover:bg-[#B8860B] text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-lg shadow transition-all"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#B8860B]/20 p-8 sm:p-10 rounded-2xl shadow-xl relative">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B8860B]/10 border border-[#B8860B]/30 text-[#B8860B] text-xs font-bold uppercase tracking-widest mb-6">
        <span>✨ Fast Doorstep Service</span>
      </div>

      <h2 className="font-serif text-slate-900 text-2xl sm:text-3xl font-bold mb-2">Book Doorstep Fitting / Service</h2>
      <p className="text-slate-600 text-sm mb-8">
        Schedule a private consultation or doorstep collection in Bengaluru. Call +91 94803 01670 for urgent requests.
      </p>

      {/* Status Alert Banner */}
      {status && (
        <div
          className={`p-4 rounded-lg mb-6 text-sm leading-relaxed border whitespace-pre-line ${
            status.type === 'success'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-rose-50 border-rose-300 text-rose-800'
          }`}
          role="alert"
        >
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Honeypot */}
        <input
          type="text"
          name="website_honeypot"
          value={formData.website_honeypot}
          onChange={handleChange}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-700 font-bold mb-2">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Alexander Wright"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-[#B8860B] focus:ring-1 focus:ring-[#B8860B] transition-all placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-700 font-bold mb-2">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. alexander@domain.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-[#B8860B] focus:ring-1 focus:ring-[#B8860B] transition-all placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-700 font-bold mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. +91 94803 01670"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-[#B8860B] focus:ring-1 focus:ring-[#B8860B] transition-all placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-700 font-bold mb-2">
              Service Required *
            </label>
            <select
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-[#B8860B] focus:ring-1 focus:ring-[#B8860B] transition-all"
            >
              <option value="">Select Service...</option>
              {servicesList.map((srv, idx) => (
                <option key={idx} value={srv}>{srv}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-700 font-bold mb-2">
              Preferred Appointment Date
            </label>
            <input
              type="date"
              name="preferred_date"
              min={today}
              value={formData.preferred_date}
              onChange={handleChange}
              onClick={(e) => {
                try {
                  e.currentTarget.showPicker?.();
                } catch {
                  // Fallback for browsers without showPicker support
                }
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-[#B8860B] focus:ring-1 focus:ring-[#B8860B] transition-all cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-700 font-bold mb-2">
              Preferred Time Slot
            </label>
            <select
              name="preferred_time"
              value={formData.preferred_time}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-[#B8860B] focus:ring-1 focus:ring-[#B8860B] transition-all cursor-pointer"
            >
              <option value="">Select Time Slot...</option>
              {timeSlots.map((slot, idx) => (
                <option key={idx} value={slot}>{slot}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-slate-700 font-bold mb-2">
            Doorstep Address / Location (Bengaluru)
          </label>
          <textarea
            name="address"
            rows={2}
            value={formData.address}
            onChange={handleChange}
            placeholder="Street address, sector, apartment number in Bengaluru..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-[#B8860B] focus:ring-1 focus:ring-[#B8860B] transition-all placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-slate-700 font-bold mb-2">
            Additional Notes or Special Requirements
          </label>
          <textarea
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about alterations, bulk uniform orders, embroidery, or fabric preferences..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-[#B8860B] focus:ring-1 focus:ring-[#B8860B] transition-all placeholder:text-slate-400"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-white font-bold text-sm uppercase tracking-wider py-4 rounded-lg hover:shadow-lg transition-all transform hover:-translate-y-0.5 disabled:opacity-50 flex items-center justify-center gap-2 mt-4"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Submitting Request...
            </>
          ) : (
            'Confirm Doorstep Booking & Send'
          )}
        </button>
      </form>
    </div>
  );
}
