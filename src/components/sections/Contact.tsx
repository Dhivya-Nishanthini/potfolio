import React, { useState } from 'react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { MagneticButton } from '../ui/MagneticButton';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin, FiFileText, FiSend } from 'react-icons/fi';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email address is invalid';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Create mailto link as fallback since no EmailJS credentials are provided
      const mailtoUrl = `mailto:dhivya90430@gmail.com?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      
      window.location.href = mailtoUrl;
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-[#050508] relative overflow-hidden transition-colors duration-300">
      {/* Background aurora */}
      <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full aurora-glow-1 animate-pulse-slow filter blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-[0.25em] text-indigo-600 dark:text-indigo-400 uppercase">
              Get In Touch
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
              Let's Create Something Great
            </h3>
            <p className="text-sm text-slate-500 dark:text-gray-500 mt-2 max-w-xl mx-auto">
              Open for collaboration, student internships, full-time opportunities, or simply saying hello.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Left Details Panel */}
          <div className="lg:col-span-5 space-y-4">
            <ScrollReveal direction="right" delay={0.1}>
              <GlowCard className="p-6 border border-slate-200/50 dark:border-white/5 space-y-8">
                
                <h4 className="text-lg font-bold font-heading text-slate-900 dark:text-white">
                  Contact Information
                </h4>

                <div className="space-y-6">
                  {/* Email */}
                  <a
                    href="mailto:dhivya90430@gmail.com"
                    className="flex items-center gap-4 text-slate-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-white transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-650 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <FiMail size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">Email Address</p>
                      <p className="text-sm font-medium mt-0.5">dhivya90430@gmail.com</p>
                    </div>
                  </a>

                  {/* Phone */}
                  <a
                    href="tel:+919043067415"
                    className="flex items-center gap-4 text-slate-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-white transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-650 dark:text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      <FiPhone size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">Phone Number</p>
                      <p className="text-sm font-medium mt-0.5">+91 90430 67415</p>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-4 text-slate-600 dark:text-gray-400">
                    <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500 dark:text-pink-400">
                      <FiMapPin size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">Location</p>
                      <p className="text-sm font-medium mt-0.5">Coimbatore, Tamil Nadu, India</p>
                    </div>
                  </div>

                  {/* Resume Link */}
                  <a
                    href="https://drive.google.com/file/d/12iZV6HtHlt_W6uBz66NM9KWyZMVimJHt/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-slate-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-white transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-650 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <FiFileText size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">Resume Document</p>
                      <p className="text-sm font-medium mt-0.5">View PDF on Google Drive</p>
                    </div>
                  </a>
                </div>

                {/* Social icons */}
                <div className="pt-6 border-t border-slate-200/60 dark:border-white/5 flex gap-4">
                  <a
                    href="https://linkedin.com/in/dhivya-nishanthini-s-175a39375/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-slate-200/50 hover:bg-slate-200 border border-slate-300/30 text-slate-500 hover:text-slate-800 dark:bg-white/5 dark:border-white/5 dark:hover:bg-white/10 dark:text-gray-400 dark:hover:text-white flex items-center justify-center transition-all focus-ring cursor-pointer"
                    aria-label="LinkedIn"
                  >
                    <FiLinkedin size={18} />
                  </a>
                  <a
                    href="https://github.com/Dhivya-Nishanthini"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-slate-200/50 hover:bg-slate-200 border border-slate-300/30 text-slate-500 hover:text-slate-800 dark:bg-white/5 dark:border-white/5 dark:hover:bg-white/10 dark:text-gray-400 dark:hover:text-white flex items-center justify-center transition-all focus-ring cursor-pointer"
                    aria-label="GitHub"
                  >
                    <FiGithub size={18} />
                  </a>
                </div>

              </GlowCard>
            </ScrollReveal>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="left" delay={0.1}>
              <GlowCard className="p-8 border border-slate-200/50 dark:border-white/5">
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name and Email side by side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[10px] text-slate-500 dark:text-gray-400 uppercase tracking-wider font-bold">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full bg-slate-100 dark:bg-white/5 border rounded-xl px-4 py-3 text-sm text-slate-905 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors ${
                          errors.name ? 'border-red-500' : 'border-slate-200 dark:border-white/10'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-[10px] text-red-500">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[10px] text-slate-500 dark:text-gray-400 uppercase tracking-wider font-bold">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full bg-slate-100 dark:bg-white/5 border rounded-xl px-4 py-3 text-sm text-slate-905 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors ${
                          errors.email ? 'border-red-500' : 'border-slate-200 dark:border-white/10'
                        }`}
                        placeholder="johndoe@example.com"
                      />
                      {errors.email && <p className="text-[10px] text-red-500">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-[10px] text-slate-500 dark:text-gray-400 uppercase tracking-wider font-bold">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full bg-slate-100 dark:bg-white/5 border rounded-xl px-4 py-3 text-sm text-slate-905 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors ${
                        errors.subject ? 'border-red-500' : 'border-slate-200 dark:border-white/10'
                      }`}
                      placeholder="Project details, job request..."
                    />
                    {errors.subject && <p className="text-[10px] text-red-500">{errors.subject}</p>}
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-[10px] text-slate-500 dark:text-gray-400 uppercase tracking-wider font-bold">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full bg-slate-100 dark:bg-white/5 border rounded-xl px-4 py-3 text-sm text-slate-905 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none ${
                        errors.message ? 'border-red-500' : 'border-slate-200 dark:border-white/10'
                      }`}
                      placeholder="Hi Dhivya, I would love to talk about..."
                    />
                    {errors.message && <p className="text-[10px] text-red-500">{errors.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <MagneticButton className="w-full" type="submit">
                      <span className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-heading font-semibold text-sm rounded-xl transition-all shadow-md shadow-indigo-600/10 cursor-pointer">
                        Send Message <FiSend />
                      </span>
                    </MagneticButton>
                  </div>

                  {/* Feedback Message */}
                  {submitted && (
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 text-center font-medium font-heading animate-pulse">
                      Redirecting to default email client with your message details...
                    </p>
                  )}

                </form>
              </GlowCard>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
