import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, User, Building2 } from 'lucide-react';

export default function Contact({ darkMode }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.phone.trim() || !/^[0-9]{10}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Valid 10-digit phone required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);

    // ─── Web3Forms Integration ───
    // Get a free key instantly by submitting your email at: https://web3forms.com/
    // Paste the key here to receive messages directly in your inbox!
    const accessKey = "361d67b5-aec3-46e8-9e03-d6a2a51db223"; 

    if (accessKey && accessKey !== "YOUR_ACCESS_KEY_HERE") {
      try {
        const formData = new FormData();
        formData.append("access_key", accessKey);
        formData.append("name", form.name);
        formData.append("email", form.email);
        formData.append("phone", form.phone);
        formData.append("company", form.company || "Not Provided");
        formData.append("message", form.message);
        formData.append("subject", "New Lead from KGFNextue Software Website!");
        formData.append("from_name", "KGFNextue Website");

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });
        const data = await response.json();
        
        if (data.success) {
          setStatus('success');
          setForm({ name: '', email: '', phone: '', company: '', message: '' });
        } else {
          setStatus('error');
        }
      } catch (err) {
        console.error("Submission error:", err);
        setStatus('error');
      }
    } else {
      // Demo mode fallback if accessKey is not set
      await new Promise(r => setTimeout(r, 1500));
      setStatus('success');
      setForm({ name: '', email: '', phone: '', company: '', message: '' });
    }

    setLoading(false);
    setTimeout(() => setStatus(null), 5000);
  };

  const contacts = [
    { icon: <Mail size={20} />, label: 'Email', val: 'guptabhavesh49@outlook.com', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { icon: <MapPin size={20} />, label: 'Location', val: 'Indore, Madhya Pradesh, India', color: 'text-primary', bg: 'bg-primary/10' },
    { icon: <Phone size={20} />, label: 'Support', val: '24/7 Available', color: 'text-green-400', bg: 'bg-green-500/10' },
  ];

  const inputClass = (field) =>
    `form-input ${errors[field] ? 'border-red-500 focus:border-red-500' : ''}`;

  return (
    <section id="contact" className={`section-padding ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-primary text-sm font-semibold">Get In Touch</span>
          </div>
          <h2 className={`text-4xl lg:text-5xl font-black font-heading mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Contact <span className="gradient-text">Us</span>
          </h2>
          <p className={`text-lg max-w-xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Ready to digitalize your business? Let's talk. Our team will get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Contact Info Cards */}
            {contacts.map((c) => (
              <div
                key={c.label}
                className={`flex items-start gap-4 p-5 rounded-2xl ${
                  darkMode ? 'glass-card border border-white/10' : 'bg-white border border-gray-100 shadow-md'
                }`}
              >
                <div className={`flex-shrink-0 w-11 h-11 rounded-xl ${c.bg} ${c.color} flex items-center justify-center`}>
                  {c.icon}
                </div>
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    {c.label}
                  </div>
                  <div className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{c.val}</div>
                </div>
              </div>
            ))}

            {/* Map embed */}
            <div className={`flex-1 rounded-2xl overflow-hidden ${darkMode ? 'border border-white/10' : 'border border-gray-200 shadow-md'}`}>
              <iframe
                title="KGFNextue Software Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d234867.41655655455!2d75.71310095!3d22.7195687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: 0, filter: darkMode ? 'invert(0.9) hue-rotate(180deg)' : 'none' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Social links */}
            <div className={`p-5 rounded-2xl ${darkMode ? 'glass-card border border-white/10' : 'bg-white border border-gray-100 shadow-md'}`}>
              <p className={`text-sm font-semibold mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Follow Us</p>
              <div className="flex gap-3">
                {[
                  { label: 'LinkedIn', emoji: '💼' },
                  { label: 'Twitter', emoji: '🐦' },
                  { label: 'Instagram', emoji: '📸' },
                  { label: 'YouTube', emoji: '▶️' },
                ].map((s) => (
                  <button
                    key={s.label}
                    className={`flex-1 py-2.5 rounded-xl text-center text-xs font-semibold transition-all duration-300 ${
                      darkMode
                        ? 'bg-white/10 text-gray-300 hover:bg-primary/30 hover:text-white'
                        : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-primary hover:text-primary'
                    }`}
                  >
                    {s.emoji}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className={`rounded-3xl p-8 lg:p-10 ${
              darkMode ? 'glass-card border border-primary/20' : 'bg-white border border-gray-100 shadow-2xl'
            }`}>
              <h3 className={`text-2xl font-bold font-heading mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Send us a Message
              </h3>
              <p className={`text-sm mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the details below and we'll reach out within 24 hours.
              </p>

              {/* Status messages */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 bg-green-500/15 border border-green-500/30 rounded-xl p-4 mb-6"
                >
                  <CheckCircle size={20} className="text-green-400" />
                  <span className="text-green-400 text-sm font-medium">
                    Message sent! We'll contact you within 24 hours.
                  </span>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 bg-red-500/15 border border-red-500/30 rounded-xl p-4 mb-6"
                >
                  <AlertCircle size={20} className="text-red-400" />
                  <span className="text-red-400 text-sm font-medium">
                    Failed to send message. Please check your internet or try again.
                  </span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Full Name *
                    </label>
                    <div className="relative">
                      <User size={16} className={`absolute left-4 top-1/2 -translate-y-1/2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Rajesh Sharma"
                        className={`${inputClass('name')} !pl-11 ${!darkMode ? 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white' : ''}`}
                      />
                    </div>
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail size={16} className={`absolute left-4 top-1/2 -translate-y-1/2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className={`${inputClass('email')} !pl-11 ${!darkMode ? 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white' : ''}`}
                      />
                    </div>
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone size={16} className={`absolute left-4 top-1/2 -translate-y-1/2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="9876543210"
                        className={`${inputClass('phone')} !pl-11 ${!darkMode ? 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white' : ''}`}
                      />
                    </div>
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  {/* Company */}
                  <div>
                    <label className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Company Name
                    </label>
                    <div className="relative">
                      <Building2 size={16} className={`absolute left-4 top-1/2 -translate-y-1/2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your Company Ltd."
                        className={`form-input !pl-11 ${!darkMode ? 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white' : ''}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project requirements..."
                    className={`${inputClass('message')} resize-none ${!darkMode && 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white'}`}
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center text-base disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
