import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Send, 
  Check, 
  Copy, 
  MessageSquare, 
  ExternalLink,
  AlertCircle
} from 'lucide-react';
import { profileData } from '../data/profileData';
import { copyToClipboard, buildMailtoUrl } from '../utils/helpers';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) errs.subject = 'Please enter a subject.';
    if (!formData.message.trim()) {
      errs.message = 'Please provide a brief message.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters.';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Direct mailto generation as primary fallback
    const mailtoLink = buildMailtoUrl({
      to: profileData.email,
      subject: `[Portfolio Contact] ${formData.subject} - from ${formData.name}`,
      body: `Hi Aditi,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
    });

    setSubmitted(true);
    window.location.href = mailtoLink;
  };

  const handleCopyEmail = async () => {
    await copyToClipboard(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = async () => {
    await copyToClipboard(profileData.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 md:py-28 relative overflow-hidden w-full max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-cyan-950/50 border border-cyan-800/60 text-cyan-400">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Let's Connect & Collaborate
          </h2>
          <p className="text-slate-400 text-xs sm:text-base leading-relaxed">
            Actively seeking Full Stack Developer (MERN) roles, technical collaborations, and software engineering opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Contact Information & Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            
            <div className="p-5 sm:p-6 rounded-2xl glass-panel border border-slate-800/90 bg-dark-900/80 space-y-5 sm:space-y-6">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white">Direct Contact Info</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Click to copy or launch directly in your default mail application.
                </p>
              </div>

              {/* Email Box */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 flex items-center justify-between gap-2 group">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-lg bg-indigo-950/60 text-indigo-400 border border-indigo-800/60 flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] sm:text-[11px] font-mono text-slate-400">Email Address</div>
                    <a 
                      href={`mailto:${profileData.email}`}
                      className="text-xs sm:text-sm font-semibold text-slate-200 hover:text-cyan-400 transition-colors break-all"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors flex-shrink-0"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Box */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 flex items-center justify-between gap-2 group">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-lg bg-cyan-950/60 text-cyan-400 border border-cyan-800/60 flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] sm:text-[11px] font-mono text-slate-400">Phone & WhatsApp</div>
                    <a 
                      href={`tel:${profileData.phone}`}
                      className="text-xs sm:text-sm font-semibold text-slate-200 hover:text-cyan-400 transition-colors"
                    >
                      {profileData.phoneFormatted}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyPhone}
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors flex-shrink-0"
                  title="Copy phone to clipboard"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location Box */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-[11px] font-mono text-slate-400">Location</div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-200">
                    {profileData.location}
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                  Professional Profiles
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  <a
                    href={profileData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 sm:p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 flex items-center gap-2 text-slate-200 hover:text-white transition-colors group"
                  >
                    <Github className="w-4 h-4 text-slate-400 group-hover:text-white flex-shrink-0" />
                    <span className="text-xs font-semibold">GitHub</span>
                    <ExternalLink className="w-3 h-3 text-slate-500 ml-auto flex-shrink-0" />
                  </a>

                  <a
                    href={profileData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 sm:p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-indigo-500/50 flex items-center gap-2 text-slate-200 hover:text-indigo-400 transition-colors group"
                  >
                    <Linkedin className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 flex-shrink-0" />
                    <span className="text-xs font-semibold">LinkedIn</span>
                    <ExternalLink className="w-3 h-3 text-slate-500 ml-auto flex-shrink-0" />
                  </a>
                </div>
              </div>

            </div>

            {/* Quick response banner */}
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"></span>
              <span className="text-xs text-slate-300">
                <strong>Fast Response:</strong> Usually replies within 24 hours. Open to relocation & remote roles.
              </span>
            </div>

          </div>

          {/* Working Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-7 md:p-8 rounded-2xl glass-panel border border-slate-800/90 bg-dark-900/90 shadow-2xl">
              
              <div className="flex items-center justify-between mb-5 sm:mb-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">Send a Direct Message</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Direct validation with instant email dispatch.
                  </p>
                </div>
                <div className="p-2 rounded-xl bg-indigo-950/50 border border-indigo-800/50 text-indigo-400 flex-shrink-0">
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </div>

              {submitted ? (
                <div className="p-6 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Message Prepared!</h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    Your email client has been launched with your message pre-filled. If it didn't open automatically, you can email directly to:
                  </p>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="inline-block font-mono text-xs text-cyan-300 font-bold hover:underline break-all"
                  >
                    {profileData.email}
                  </a>
                  <div>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-3 text-xs text-slate-400 hover:text-white underline"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1">
                        Your Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Hiring Manager"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
                          errors.name ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1">
                        Your Email <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. recruiter@company.com"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
                          errors.email ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">
                      Subject <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Full Stack Developer (MERN) Opportunity"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.subject ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">
                      Message <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details about the role, technical scope, or project..."
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-colors resize-none ${
                        errors.message ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 transition-all shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
