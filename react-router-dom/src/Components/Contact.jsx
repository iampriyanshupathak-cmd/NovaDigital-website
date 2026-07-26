import React, { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, ArrowRight } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    service: 'Web Development',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: '', email: '', subject: '', service: 'Web Development', message: '' })
      }, 5000)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="space-y-20 py-12">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">Contact Us</h2>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let's Build Something Exceptional Together
          </h1>
          <p className="text-slate-300 text-base sm:text-lg">
            Have a question, new project inquiry, or strategic partnership idea? Fill out the form below or drop us an email.
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Info */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Contact Information</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Our team responds to all project inquiries within 24 business hours. Let's schedule a call to talk about your vision.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="p-3 bg-blue-600/20 text-blue-400 rounded-lg">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email Us</h4>
                  <p className="text-base font-medium text-white">hello@mueller-agency.com</p>
                  <p className="text-xs text-slate-500">Fastest response time for new inquiries</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="p-3 bg-emerald-600/20 text-emerald-400 rounded-lg">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Call Us</h4>
                  <p className="text-base font-medium text-white">+1 (800) 555-0199</p>
                  <p className="text-xs text-slate-500">Mon - Fri from 9am to 6pm EST</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="p-3 bg-purple-600/20 text-purple-400 rounded-lg">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Headquarters</h4>
                  <p className="text-base font-medium text-white">75 Broad Street, Suite 1400</p>
                  <p className="text-xs text-slate-500">New York, NY 10004</p>
                </div>
              </div>
            </div>

            {/* Office Hours */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-3">
              <div className="flex items-center space-x-2 text-white font-semibold text-sm">
                <Clock className="h-4 w-4 text-blue-400" />
                <span>Global Office Hours</span>
              </div>
              <p className="text-xs text-slate-400">
                New York: 9:00 AM - 6:00 PM EST<br />
                London: 9:00 AM - 5:00 PM GMT<br />
                Tokyo: 10:00 AM - 7:00 PM JST
              </p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl relative">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Sent Successfully!</h3>
                <p className="text-slate-400 max-w-md mx-auto text-sm">
                  Thank you for reaching out to Mueller Agency. One of our lead project managers will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Send Us a Message</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. john@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="e.g. Website Redesign Inquiry"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Interested Service</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="Web Development">Web Development</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Brand Strategy">Brand Strategy</option>
                      <option value="Mobile Application">Mobile Application</option>
                      <option value="Dedicated Sprint">Dedicated Sprint</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Project Details / Message *</label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    placeholder="Tell us about your project goals, timeline, and budget..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center space-x-2 rounded-xl bg-blue-600 py-3.5 px-6 font-semibold text-white shadow-lg hover:bg-blue-500 transition-all duration-200"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Embedded Map Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 relative aspect-[21/9] shadow-2xl">
          <iframe
            title="Office Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.01369468459501!3d40.70563087933215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a165bed0ccb%3A0x2964e56598c760a9!2s75%20Broad%20St%2C%20New%20York%2C%20NY%2010004!5e0!3m2!1sen!2sus!4v1625000000000!5m2!1sen!2sus"
            className="w-full h-full grayscale opacity-80 invert filter hover:opacity-100 transition-opacity"
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  )
}
