import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    bill: '',
    area: '',
    systemSize: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Listen for the custom event from the Solar Savings Calculator to auto-fill inputs
  useEffect(() => {
    const handleCalculatorApply = (e) => {
      const { bill, area, systemSize } = e.detail;
      setFormData(prev => ({
        ...prev,
        bill: bill.toString(),
        area: area.toString(),
        systemSize: systemSize.toString(),
        message: `I computed a recommended solar system size of ${systemSize} kW based on my monthly bill of ₹${bill} and available roof space of ${area} sq. ft. Please provide an official quotation.`
      }));
    };

    window.addEventListener('solarCalculatorApply', handleCalculatorApply);
    return () => {
      window.removeEventListener('solarCalculatorApply', handleCalculatorApply);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  const { error } = await supabase
    .from("contacts")
    .insert([
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        bill: formData.bill ? Number(formData.bill) : null,
        area: formData.area ? Number(formData.area) : null,
        system_size: formData.systemSize
          ? Number(formData.systemSize)
          : null,
        message: formData.message,
      },
    ]);

  setIsSubmitting(false);

  if (error) {
    console.error(error);
    alert("Something went wrong. Please try again.");
    return;
  }

  setSubmitted(true);

  setFormData({
    name: "",
    email: "",
    phone: "",
    city: "",
    bill: "",
    area: "",
    systemSize: "",
    message: "",
  });
};

  return (
    <div className="contact-section-container" style={{ position: 'relative' }}>
      <div className="contact-grid">
        {/* Info Box */}
        <div className="contact-info glass" style={{
          padding: '40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundImage: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(6, 182, 212, 0.05) 100%)'
        }}>
          <div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '16px' }} className="gradient-text">Let's Design Your Solar System</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.95rem' }}>
              Have questions about solar panel installation, smart home automation, or government subsidies in India? Reach out to our technical engineering specialists today.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Item 1 */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{
                  background: 'var(--color-accent-green-glow)',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  borderRadius: '10px',
                  padding: '10px',
                  display: 'flex'
                }}>
                  <Phone size={20} style={{ color: 'var(--color-accent-green)' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '600', color: '#fff' }}>Call or WhatsApp Us</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>+91 86999 86908</p>
                </div>
              </div>

              {/* Item 2 */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{
                  background: 'var(--color-accent-gold-glow)',
                  border: '1px solid rgba(245, 158, 11, 0.2)',
                  borderRadius: '10px',
                  padding: '10px',
                  display: 'flex'
                }}>
                  <Mail size={20} style={{ color: 'var(--color-accent-gold)' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '600', color: '#fff' }}>Email Address</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>garrysehmbey@yahoo.in</p>
                </div>
              </div>

              {/* Item 3 */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{
                  background: 'rgba(6, 182, 212, 0.1)',
                  border: '1px solid rgba(6, 182, 212, 0.2)',
                  borderRadius: '10px',
                  padding: '10px',
                  display: 'flex'
                }}>
                  <MapPin size={20} style={{ color: 'var(--color-accent-teal)' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '600', color: '#fff' }}>Headquarters</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Jalandhar, India</p>
                </div>
              </div>

              {/* Item 4 */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '10px',
                  padding: '10px',
                  display: 'flex'
                }}>
                  <Clock size={20} style={{ color: 'var(--text-secondary)' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '600', color: '#fff' }}>Office Hours</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Mon - Sat: 9:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{
            marginTop: '32px',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            fontSize: '0.85rem',
            color: 'var(--text-muted)'
          }}>
            🏢 Korwals Solar & Automation LLP
          </div>
        </div>

        {/* Form Box */}
        <div className="contact-form-box glass" style={{
          padding: '40px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {submitted ? (
            <div className="success-overlay" style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              minHeight: '400px',
              textAlign: 'center',
              animation: 'fade-in 0.5s ease forwards'
            }}>
              <CheckCircle2 size={64} style={{ color: 'var(--color-accent-green)', marginBottom: '24px', filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.4))' }} />
              <h3 style={{ fontSize: '1.8rem', marginBottom: '12px' }}>Request Received!</h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', marginBottom: '30px' }}>
                Thank you for contacting Karwal Solar. An energy specialist will review your parameters and contact you via phone/email within 24 business hours.
              </p>
              <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Request a Free Consultation</h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="form-row-double">
                <div>
                  <label htmlFor="form-name">Full Name *</label>
                  <input
                    type="text"
                    id="form-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Ajay Mughraan"
                  />
                </div>
                <div>
                  <label htmlFor="form-phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="form-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 XXXXX 99707"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="form-email">Email Address *</label>
                <input
                  type="email"
                  id="form-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="mughraan27@gmail.com"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }} className="form-row-triple">
                <div>
                  <label htmlFor="form-bill">Monthly Bill (₹)</label>
                  <input
                    type="number"
                    id="form-bill"
                    name="bill"
                    value={formData.bill}
                    onChange={handleChange}
                    placeholder="e.g. 4000"
                  />
                </div>
                <div>
                  <label htmlFor="form-area">Roof Area (Sq Ft)</label>
                  <input
                    type="number"
                    id="form-area"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    placeholder="e.g. 500"
                  />
                </div>
                <div>
                  <label htmlFor="form-size">Required Size (kW)</label>
                  <input
                    type="number"
                    step="0.1"
                    id="form-size"
                    name="systemSize"
                    value={formData.systemSize}
                    onChange={handleChange}
                    placeholder="e.g. 3.5"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="form-message">Special Requirements / Custom Message</label>
                <textarea
                  id="form-message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your energy needs or specific rooftop obstacles..."
                  style={{ resize: 'vertical' }}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary btn-glow"
                style={{ marginTop: '10px', display: 'flex', justifyContent: 'center' }}
              >
                {isSubmitting ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="spinner" /> Designing Quote...
                  </span>
                ) : (
                  <>
                    Send Quote Request
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Embedded CSS styles */}
      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 40px;
        }
        
        .spinner {
          display: inline-block;
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255,255,255,0.3);
          border-radius: 50%;
          border-top-color: #fff;
          animation: spin 1s ease-in-out infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          .form-row-double, .form-row-triple {
            grid-template-columns: 1fr !important;
            gap: 16px;
          }
        }
      `}</style>
    </div>
  );
}
