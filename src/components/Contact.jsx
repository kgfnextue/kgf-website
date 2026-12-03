import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  User,
  Building2,
  Clock,
} from 'lucide-react';

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      e.email = 'Valid email is required';
    }
    if (!form.phone.trim() || !/^[0-9]{10}$/.test(form.phone.replace(/\s/g, ''))) {
      e.phone = 'Valid 10-digit phone number is required';
    }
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
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);

    const accessKey = '361d67b5-aec3-46e8-9e03-d6a2a51db223';

    if (accessKey && accessKey !== 'YOUR_ACCESS_KEY_HERE') {
      try {
        const formData = new FormData();
        formData.append('access_key', accessKey);
        formData.append('name', form.name);
        formData.append('email', form.email);
        formData.append('phone', form.phone);
        formData.append('company', form.company || 'Not Provided');
        formData.append('message', form.message);
        formData.append('subject', 'New Lead from Microlence Website');
        formData.append('from_name', 'Microlence Website');

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData,
        });
        const data = await response.json();

        if (data.success) {
          setStatus('success');
          setForm({ name: '', email: '', phone: '', company: '', message: '' });
        } else {
          setStatus('error');
        }
      } catch (err) {
        console.error('Submission error:', err);
        setStatus('error');
      }
    } else {
      await new Promise((r) => setTimeout(r, 1000));
      setStatus('success');
      setForm({ name: '', email: '', phone: '', company: '', message: '' });
    }

    setLoading(false);
    setTimeout(() => setStatus(null), 5000);
  };

  const contacts = [
    {
      icon: <Mail size={19} />,
      label: 'Email',
      val: 'microlencedigitaltechnologies@gmail.com',
      href: 'mailto:microlencedigitaltechnologies@gmail.com',
      color: 'text-indigo-600 bg-indigo-50',
    },
    {
      icon: <MapPin size={19} />,
      label: 'Headquarters',
      val: '102, Ananda Bhavana Apartment, Ananda Premium Bungalow, Near Treasure Township, Bijalpur, Indore, Madhya Pradesh – 452012, India',
      color: 'text-sky-600 bg-sky-50',
    },
    {
      icon: <Clock size={19} />,
      label: 'Business Support',
      val: 'Mon–Sat · Dedicated 24/7 SLA Support',
      color: 'text-emerald-600 bg-emerald-50',
    },
  ];

  const inputClass = (field) =>
    `form-input ${errors[field] ? '!border-red-500 focus:!border-red-500' : ''}`;

  return (
    <section id="contact" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-indigo-50 border border-indigo-100 rounded-full px-3.5 py-1 mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold font-heading text-slate-900 mb-4">
            Contact <span className="gradient-text">Our Team</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-500">
            Ready to digitize your distribution or loyalty workflow? Share your requirements and we will respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {contacts.map((c) => (
              <div
                key={c.label}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 shadow-soft"
              >
                <div className={`flex-shrink-0 w-11 h-11 rounded-xl ${c.color} flex items-center justify-center`}>
                  {c.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                    {c.label}
                  </div>
                  {c.href ? (
                    <a
                      href={c.href}
                      className="text-sm font-semibold text-slate-800 hover:text-primary transition-colors break-all"
                    >
                      {c.val}
                    </a>
                  ) : (
                    <div className="text-sm font-semibold text-slate-800">{c.val}</div>
                  )}
                </div>
              </div>
            ))}

          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.18 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-card">
              <h3 className="text-2xl font-bold font-heading text-slate-900 mb-1.5">
                Request a Demo or Consultation
              </h3>
              <p className="text-sm text-slate-500 mb-7">
                Fill out the form below and a product specialist will reach out shortly.
              </p>

              {status === 'success' && (
                <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6">
                  <CheckCircle2 size={20} className="text-emerald-600 flex-shrink-0" />
                  <span className="text-emerald-800 text-sm font-medium">
                    Message sent successfully. Our team will contact you within 24 hours.
                  </span>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                  <AlertCircle size={20} className="text-red-600 flex-shrink-0" />
                  <span className="text-red-800 text-sm font-medium">
                    Unable to send message right now. Please email us directly at microlencedigitaltechnologies@gmail.com.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Rajesh Sharma"
                        className={`${inputClass('name')} !pl-10`}
                      />
                    </div>
                    {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Work Email *
                    </label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className={`${inputClass('email')} !pl-10`}
                      />
                    </div>
                    {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="9876543210"
                        className={`${inputClass('phone')} !pl-10`}
                      />
                    </div>
                    {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Company Name
                    </label>
                    <div className="relative">
                      <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your Company Pvt. Ltd."
                        className="form-input !pl-10"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Project Requirements *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about the software solution or features you are looking for..."
                    className={`${inputClass('message')} resize-none`}
                  />
                  {errors.message && <p className="text-red-600 text-xs mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center text-sm sm:text-base py-3.5 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending Request...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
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
