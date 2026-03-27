import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-primary text-white py-20 mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-slate-300">
            We're here to help. Reach out to us for any inquiries, support, or to discuss your next big event.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-primary mb-6">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">Phone / WhatsApp</h4>
                    <a href="tel:+254759880626" className="text-slate-600 hover:text-accent transition-colors block">+254 759 880 626</a>
                    <a href="https://wa.me/254759880626" target="_blank" rel="noopener noreferrer" className="text-sm text-accent font-medium mt-1 inline-block">Chat on WhatsApp &rarr;</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">Email</h4>
                    <a href="mailto:astraltech.prints@gmail.com" className="text-slate-600 hover:text-accent transition-colors block break-all">astraltech.prints@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">Location</h4>
                    <p className="text-slate-600">Nairobi, Kenya<br/>(Available Nationwide)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary text-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold mb-4">Business Hours</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex justify-between border-b border-slate-700 pb-2">
                  <span>Monday - Friday</span>
                  <span className="font-medium text-white">8:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-slate-700 pb-2">
                  <span>Saturday</span>
                  <span className="font-medium text-white">9:00 AM - 2:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium text-accent">Closed (Except for Events)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100 h-full">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-3xl font-heading font-bold text-primary mb-4">Message Sent!</h3>
                  <p className="text-slate-600 mb-8 max-w-md">
                    Thank you for contacting us. We have received your message and will get back to you shortly.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-heading font-bold text-primary mb-6">Send us a Message</h2>
                  <p className="text-slate-600 mb-8">
                    Have a question or need a quick consultation? Fill out the form below and our team will respond promptly.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-semibold text-slate-700">Your Name *</label>
                        <input required type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email Address *</label>
                        <input required type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="john@example.com" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-semibold text-slate-700">Subject</label>
                      <input type="text" id="subject" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="How can we help you?" />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-semibold text-slate-700">Message *</label>
                      <textarea required id="message" rows={6} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none" placeholder="Write your message here..."></textarea>
                    </div>

                    <button type="submit" className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg w-full md:w-auto">
                      Send Message <Send size={20} />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
